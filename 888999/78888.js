import { pathToFileURL } from 'node:url';

const DEFAULT_ITERATIONS = 100;
const DEFAULT_FLOW_RATE = 0.5;
const EPSILON = 1e-12;

/**
 * 有界缓存，使用 LEI（Least Recently Inserted，最近插入优先淘汰）策略。
 *
 * Map 会按照插入顺序保存键。缓存已满时，新键会淘汰最早插入的键；读取命中
 * 不会改变顺序。重新设置一个已存在的键会将它视为一次新插入并移动到末尾。
 * 查找、写入和淘汰的平均时间复杂度均为 O(1)。
 */
export class LeiCache {
  #entries = new Map();

  #capacity;

  #onEvict;

  constructor(capacity = 100, onEvict) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new RangeError('capacity must be a positive integer');
    }
    if (onEvict !== undefined && typeof onEvict !== 'function') {
      throw new TypeError('onEvict must be a function');
    }

    this.#capacity = capacity;
    this.#onEvict = onEvict;
  }

  get size() {
    return this.#entries.size;
  }

  get capacity() {
    return this.#capacity;
  }

  has(key) {
    return this.#entries.has(key);
  }

  /**
   * 获取缓存值。命中读取不会更新键的插入顺序，这是 LEI 与 LRU 的关键区别。
   */
  get(key) {
    return this.#entries.get(key);
  }

  /**
   * 写入缓存值，并在容量不足时淘汰最早插入的键。
   *
   * @returns {LeiCache} 当前缓存实例，便于链式调用
   */
  set(key, value) {
    if (this.#entries.has(key)) {
      // 删除后重新写入，使该键成为最近插入的键。
      this.#entries.delete(key);
    } else if (this.#entries.size >= this.#capacity) {
      const oldestKey = this.#entries.keys().next().value;
      const oldestValue = this.#entries.get(oldestKey);
      this.#entries.delete(oldestKey);
      this.#onEvict?.(oldestValue, oldestKey, this);
    }

    this.#entries.set(key, value);
    return this;
  }

  delete(key) {
    return this.#entries.delete(key);
  }

  clear() {
    this.#entries.clear();
  }

  keys() {
    return [...this.#entries.keys()];
  }

  values() {
    return [...this.#entries.values()];
  }

  entries() {
    return [...this.#entries.entries()];
  }

  forEach(callback, thisArg) {
    this.#entries.forEach(callback, thisArg);
  }
}

/**
 * 创建 LEI 缓存的便捷工厂函数。
 */
export function createLeiCache(capacity, onEvict) {
  return new LeiCache(capacity, onEvict);
}

function assertFiniteNumber(value, name) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${name} must be a finite number`);
  }
}



function validateTerrain(terrain) {
  if (!Array.isArray(terrain) || terrain.length === 0) {
    throw new TypeError('Terrain must be a non-empty array');
  }

  if (!Array.isArray(terrain[0]) || terrain[0].length === 0) {
    throw new TypeError('Terrain rows must be non-empty arrays');
  }

  const width = terrain[0].length;

  return terrain.map((row, rowIndex) => {
    if (!Array.isArray(row)) {
      throw new TypeError(`Terrain row ${rowIndex} must be an array`);
    }
    if (row.length !== width) {
      throw new TypeError('Terrain must be a rectangular grid');
    }

    return row.map((height, columnIndex) => {
      assertFiniteNumber(height, `Terrain value at [${rowIndex}][${columnIndex}]`);
      return height;
    });
  });
}

function createInitialWater(initialWater, height, width) {
  if (initialWater === undefined) {
    return Array.from({ length: height }, () => Array(width).fill(0));
  }

  if (typeof initialWater === 'number') {
    assertFiniteNumber(initialWater, 'initialWater');
    if (initialWater < 0) {
      throw new RangeError('initialWater must not be negative');
    }
    return Array.from({ length: height }, () => Array(width).fill(initialWater));
  }

  if (!Array.isArray(initialWater) || initialWater.length !== height) {
    throw new TypeError('initialWater must match the terrain dimensions');
  }

  return initialWater.map((row, rowIndex) => {
    if (!Array.isArray(row) || row.length !== width) {
      throw new TypeError('initialWater must match the terrain dimensions');
    }

    return row.map((depth, columnIndex) => {
      assertFiniteNumber(depth, `Initial water at [${rowIndex}][${columnIndex}]`);
      if (depth < 0) {
        throw new RangeError('Initial water depth must not be negative');
      }
      return depth;
    });
  });
}

function buildEdges(height, width) {
  const edges = [];

  for (let row = 0; row < height; row += 1) {
    for (let column = 0; column < width; column += 1) {
      const current = row * width + column;

      if (column + 1 < width) {
        edges.push([current, current + 1]);
      }
      if (row + 1 < height) {
        edges.push([current, current + width]);
      }
    }
  }

  return edges;
}

function cloneWater(water) {
  return water.map((row) => [...row]);
}

/**
 * 模拟液体在二维地形上的流动。
 *
 * 每个时间步先加入降雨，再根据“地表高度 = 地形高度 + 水深”计算相邻格子间
 * 的流量。所有格子的流量都基于当前时间步计算并同时更新，因此结果不会受到
 * 格子遍历顺序的影响。若某个格子的预期流出量超过现有水量，其全部流出量会
 * 按比例缩小，保证水深不会变成负数。
 *
 * @param {number[][]} terrain 矩形地形网格，数值表示地面高度
 * @param {object} [options]
 * @param {number} [options.iterations=100] 模拟时间步数
 * @param {number} [options.flowRate=0.5] 单个时间步的流动系数
 * @param {number} [options.rainfall=0] 每个时间步加入每个格子的水量
 * @param {number|number[][]} [options.initialWater=0] 初始水深
 * @param {boolean} [options.recordHistory=true] 是否记录每个时间步的状态
 * @returns {{terrain: number[][], water: number[][], frames: object[], totalWater: number}}
 */
export function simulateLiquidFlow(terrain, options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError('Options must be an object');
  }

  const iterations = options.iterations ?? DEFAULT_ITERATIONS;
  const flowRate = options.flowRate ?? DEFAULT_FLOW_RATE;
  const rainfall = options.rainfall ?? 0;
  const recordHistory = options.recordHistory ?? true;

  if (!Number.isInteger(iterations) || iterations < 0) {
    throw new RangeError('iterations must be a non-negative integer');
  }
  assertFiniteNumber(flowRate, 'flowRate');
  if (flowRate < 0) {
    throw new RangeError('flowRate must not be negative');
  }
  assertFiniteNumber(rainfall, 'rainfall');
  if (rainfall < 0) {
    throw new RangeError('rainfall must not be negative');
  }
  if (typeof recordHistory !== 'boolean') {
    throw new TypeError('recordHistory must be a boolean');
  }

  const terrainCopy = validateTerrain(terrain);
  const height = terrainCopy.length;
  const width = terrainCopy[0].length;
  let water = createInitialWater(
    options.initialWater,
    height,
    width,
  );
  const edges = buildEdges(height, width);
  const frames = [];

  const createFrame = (step) => ({
    step,
    water: cloneWater(water),
    surface: terrainCopy.map((row, rowIndex) =>
      row.map((heightValue, columnIndex) =>
        heightValue + water[rowIndex][columnIndex]),
    ),
  });

  if (recordHistory) {
    frames.push(createFrame(0));
  }

  for (let step = 1; step <= iterations; step += 1) {
    for (let row = 0; row < height; row += 1) {
      for (let column = 0; column < width; column += 1) {
        water[row][column] += rainfall;
      }
    }

    const transfers = [];
    const outgoing = Array(height * width).fill(0);

    for (const [first, second] of edges) {
      const firstRow = Math.floor(first / width);
      const firstColumn = first % width;
      const secondRow = Math.floor(second / width);
      const secondColumn = second % width;
      const firstSurface = terrainCopy[firstRow][firstColumn] + water[firstRow][firstColumn];
      const secondSurface = terrainCopy[secondRow][secondColumn] + water[secondRow][secondColumn];

      let from = first;
      let to = second;
      if (secondSurface > firstSurface) {
        from = second;
        to = first;
      }

      const sourceRow = Math.floor(from / width);
      const sourceColumn = from % width;
      const targetRow = Math.floor(to / width);
      const targetColumn = to % width;
      const sourceSurface = terrainCopy[sourceRow][sourceColumn] + water[sourceRow][sourceColumn];
      const targetSurface = terrainCopy[targetRow][targetColumn] + water[targetRow][targetColumn];
      const difference = sourceSurface - targetSurface;

      if (difference <= EPSILON || flowRate === 0) {
        continue;
      }

      const amount = flowRate * difference;
      transfers.push({ from, to, amount });
      outgoing[from] += amount;
    }

    for (const transfer of transfers) {
      const sourceRow = Math.floor(transfer.from / width);
      const sourceColumn = transfer.from % width;
      const availableWater = water[sourceRow][sourceColumn];

      if (outgoing[transfer.from] > availableWater) {
        transfer.amount *= availableWater / outgoing[transfer.from];
      }
    }

    const depthChange = Array.from({ length: height }, () => Array(width).fill(0));
    for (const transfer of transfers) {
      const fromRow = Math.floor(transfer.from / width);
      const fromColumn = transfer.from % width;
      const toRow = Math.floor(transfer.to / width);
      const toColumn = transfer.to % width;
      depthChange[fromRow][fromColumn] -= transfer.amount;
      depthChange[toRow][toColumn] += transfer.amount;
    }

    for (let row = 0; row < height; row += 1) {
      for (let column = 0; column < width; column += 1) {
        const nextDepth = water[row][column] + depthChange[row][column];
        water[row][column] = Math.abs(nextDepth) < EPSILON ? 0 : Math.max(0, nextDepth);
      }
    }

    if (recordHistory) {
      frames.push(createFrame(step));
    }
  }

  const totalWater = water.reduce(
    (rowTotal, row) => rowTotal + row.reduce((sum, depth) => sum + depth, 0),
    0,
  );

  return {
    terrain: terrainCopy,
    water,
    frames,
    totalWater,
  };
}

export const liquidFlow = simulateLiquidFlow;

export default simulateLiquidFlow;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const terrain = [
    [3, 2, 1],
    [2, 1, 0],
    [1, 0, 0],
  ];
  const result = simulateLiquidFlow(terrain, {
    iterations: 20,
    rainfall: 0.1,
  });

  console.log('Liquid Flow Simulation');
  console.log('Final water depths:');
  for (const row of result.water) {
    console.log(row.map((depth) => depth.toFixed(3)).join(' '));
  }
}
