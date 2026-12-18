import test from 'node:test';
import assert from 'node:assert/strict';

import defaultSimulateLiquidFlow, {
  LeiCache,
  createLeiCache,
  simulateLiquidFlow,
  liquidFlow,
} from './78888.js';

test('LeiCache rejects an invalid capacity', () => {
  assert.throws(() => new LeiCache(0), RangeError);
  assert.throws(() => new LeiCache(-1), RangeError);
  assert.throws(() => new LeiCache(1.5), RangeError);
  assert.throws(() => new LeiCache('10'), RangeError);
});

test('LeiCache falls back to a default capacity', () => {
  assert.equal(new LeiCache().capacity, 100);
});

test('LeiCache rejects a non-function onEvict callback', () => {
  assert.throws(() => new LeiCache(10, 'callback'), TypeError);
});

test('createLeiCache builds a cache with the requested capacity', () => {
  const cache = createLeiCache(3);

  assert.ok(cache instanceof LeiCache);
  assert.equal(cache.capacity, 3);
  assert.equal(cache.size, 0);
});

test('LeiCache stores and retrieves values', () => {
  const cache = new LeiCache(3);

  cache.set('a', 1);
  cache.set('b', 2);

  assert.equal(cache.size, 2);
  assert.equal(cache.get('a'), 1);
  assert.equal(cache.get('b'), 2);
  assert.equal(cache.get('missing'), undefined);
  assert.equal(cache.has('a'), true);
  assert.equal(cache.has('missing'), false);
});

test('LeiCache.set returns the cache instance for chaining', () => {
  const cache = new LeiCache(3);

  assert.equal(cache.set('a', 1), cache);
  assert.equal(cache.set('a', 1).set('b', 2), cache);
  assert.equal(cache.size, 2);
});

test('LeiCache evicts the least recently inserted key once it is full', () => {
  const evicted = [];
  const cache = new LeiCache(2, (value, key) => {
    evicted.push([key, value]);
  });

  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3);

  assert.equal(cache.size, 2);
  assert.equal(cache.has('a'), false);
  assert.equal(cache.has('b'), true);
  assert.equal(cache.has('c'), true);
  assert.deepEqual([...cache.keys()], ['b', 'c']);
  assert.deepEqual(evicted, [['a', 1]]);
});

test('LeiCache reads do not refresh the insertion order', () => {
  const cache = new LeiCache(2);

  cache.set('a', 1);
  cache.set('b', 2);
  cache.get('a');
  cache.get('a');
  cache.set('c', 3);

  assert.equal(cache.has('a'), false);
  assert.equal(cache.has('b'), true);
  assert.equal(cache.has('c'), true);
});

test('LeiCache treats rewriting an existing key as a new insertion', () => {
  const evicted = [];
  const cache = new LeiCache(2, (value, key) => {
    evicted.push(key);
  });

  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('a', 10);
  cache.set('c', 3);

  assert.equal(cache.has('b'), false);
  assert.equal(cache.has('a'), true);
  assert.equal(cache.get('a'), 10);
  assert.deepEqual(evicted, ['b']);
});

test('LeiCache passes the evicted value, key and cache to the callback', () => {
  const calls = [];
  const cache = new LeiCache(1, (value, key, instance) => {
    calls.push([value, key, instance]);
  });

  cache.set('a', 1);
  cache.set('b', 2);

  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 1);
  assert.equal(calls[0][1], 'a');
  assert.equal(calls[0][2], cache);
});

test('LeiCache deletes entries', () => {
  const cache = new LeiCache(3);

  cache.set('a', 1);

  assert.equal(cache.delete('a'), true);
  assert.equal(cache.delete('a'), false);
  assert.equal(cache.size, 0);
});

test('LeiCache clears every entry', () => {
  const cache = new LeiCache(3);

  cache.set('a', 1);
  cache.set('b', 2);
  cache.clear();

  assert.equal(cache.size, 0);
  assert.equal(cache.has('a'), false);
  assert.equal(cache.has('b'), false);
});

test('LeiCache exposes keys, values and entries in insertion order', () => {
  const cache = new LeiCache(3);

  cache.set('a', 1);
  cache.set('b', 2);

  assert.deepEqual(cache.keys(), ['a', 'b']);
  assert.deepEqual(cache.values(), [1, 2]);
  assert.deepEqual(cache.entries(), [
    ['a', 1],
    ['b', 2],
  ]);
});

test('LeiCache.forEach visits every entry', () => {
  const cache = new LeiCache(3);
  const seen = [];

  cache.set('a', 1);
  cache.set('b', 2);
  cache.forEach((value, key) => {
    seen.push([key, value]);
  });

  assert.deepEqual(seen, [
    ['a', 1],
    ['b', 2],
  ]);
});

test('simulateLiquidFlow rejects invalid terrain', () => {
  assert.throws(() => simulateLiquidFlow([]), TypeError);
  assert.throws(() => simulateLiquidFlow('terrain'), TypeError);
  assert.throws(() => simulateLiquidFlow([[]]), TypeError);
  assert.throws(() => simulateLiquidFlow([[1, 2], [3]]), TypeError);
  assert.throws(() => simulateLiquidFlow([[1, 'x']]), TypeError);
  assert.throws(() => simulateLiquidFlow([[1, Number.NaN]]), TypeError);
});

test('simulateLiquidFlow rejects invalid options', () => {
  const terrain = [[1, 1], [1, 1]];

  assert.throws(() => simulateLiquidFlow(terrain, null), TypeError);
  assert.throws(() => simulateLiquidFlow(terrain, []), TypeError);
  assert.throws(() => simulateLiquidFlow(terrain, { iterations: -1 }), RangeError);
  assert.throws(() => simulateLiquidFlow(terrain, { iterations: 1.5 }), RangeError);
  assert.throws(() => simulateLiquidFlow(terrain, { flowRate: -1 }), RangeError);
  assert.throws(() => simulateLiquidFlow(terrain, { flowRate: 'fast' }), TypeError);
  assert.throws(() => simulateLiquidFlow(terrain, { rainfall: -1 }), RangeError);
  assert.throws(() => simulateLiquidFlow(terrain, { recordHistory: 'yes' }), TypeError);
});

test('simulateLiquidFlow rejects an invalid initial water depth', () => {
  const terrain = [[1, 1], [1, 1]];

  assert.throws(() => simulateLiquidFlow(terrain, { initialWater: -1 }), RangeError);
  assert.throws(() => simulateLiquidFlow(terrain, { initialWater: [[1]] }), TypeError);
  assert.throws(
    () => simulateLiquidFlow([[1, 1]], { initialWater: [[1, -1]] }),
    RangeError,
  );
});

test('simulateLiquidFlow returns the terrain untouched with no iterations', () => {
  const terrain = [
    [3, 2],
    [1, 0],
  ];
  const result = simulateLiquidFlow(terrain, { iterations: 0 });

  assert.deepEqual(result.terrain, terrain);
  assert.deepEqual(result.water, [
    [0, 0],
    [0, 0],
  ]);
  assert.equal(result.totalWater, 0);
  assert.equal(result.frames.length, 1);
  assert.equal(result.frames[0].step, 0);
});

test('simulateLiquidFlow does not mutate the terrain passed in', () => {
  const terrain = [
    [3, 2],
    [1, 0],
  ];
  const original = JSON.parse(JSON.stringify(terrain));

  simulateLiquidFlow(terrain, { iterations: 5, rainfall: 0.2 });

  assert.deepEqual(terrain, original);
});

test('simulateLiquidFlow conserves water when no rainfall is added', () => {
  const terrain = [
    [3, 2, 1],
    [2, 1, 0],
    [1, 0, 0],
  ];
  const result = simulateLiquidFlow(terrain, {
    iterations: 10,
    rainfall: 0,
    initialWater: 1,
  });

  // 3 x 3 个格子，每格初始水深为 1，总水量应为 9。
  assert.ok(Math.abs(result.totalWater - 9) < 1e-9, `unexpected total water ${result.totalWater}`);
  assert.equal(result.water.length, 3);
  assert.equal(result.water[0].length, 3);
});

test('simulateLiquidFlow adds rainfall to every cell on every step', () => {
  const terrain = [
    [0, 0],
    [0, 0],
  ];
  const result = simulateLiquidFlow(terrain, {
    iterations: 3,
    rainfall: 0.5,
    flowRate: 0,
  });

  assert.deepEqual(result.water, [
    [1.5, 1.5],
    [1.5, 1.5],
  ]);
  assert.ok(Math.abs(result.totalWater - 6) < 1e-9);
});

test('simulateLiquidFlow moves water from a higher cell to its lower neighbours', () => {
  const terrain = [
    [2, 0],
    [0, 0],
  ];
  const result = simulateLiquidFlow(terrain, {
    iterations: 1,
    rainfall: 0,
    flowRate: 0.5,
    initialWater: [
      [1, 0],
      [0, 0],
    ],
  });

  assert.equal(result.water[0][0], 0, 'the raised cell should be drained');
  assert.ok(
    Math.abs(result.water[0][1] - 0.5) < 1e-9,
    `unexpected water on the right neighbour ${result.water[0][1]}`,
  );
  assert.ok(
    Math.abs(result.water[1][0] - 0.5) < 1e-9,
    `unexpected water on the lower neighbour ${result.water[1][0]}`,
  );
  assert.equal(result.water[1][1], 0, 'the diagonal cell should stay dry');
  assert.ok(Math.abs(result.totalWater - 1) < 1e-9, 'flowing must not create or lose water');
});

test('simulateLiquidFlow can skip recording the frame history', () => {
  const terrain = [[1, 2]];
  const result = simulateLiquidFlow(terrain, {
    iterations: 4,
    recordHistory: false,
  });

  assert.equal(result.frames.length, 0);
});

test('simulateLiquidFlow records one frame per iteration plus the initial state', () => {
  const terrain = [[1, 2]];
  const result = simulateLiquidFlow(terrain, { iterations: 4 });

  assert.equal(result.frames.length, 5);
  assert.deepEqual(
    result.frames.map((frame) => frame.step),
    [0, 1, 2, 3, 4],
  );
  assert.equal(result.frames[0].water.length, 1);
  assert.equal(result.frames[0].surface[0].length, 2);
});

test('liquidFlow is an alias of simulateLiquidFlow', () => {
  assert.equal(liquidFlow, simulateLiquidFlow);
});

test('the default export is simulateLiquidFlow', () => {
  assert.equal(defaultSimulateLiquidFlow, simulateLiquidFlow);
});
