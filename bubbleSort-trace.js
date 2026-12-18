import { pathToFileURL } from 'node:url';

import { bubbleSort } from './bubbleSort.js';

/**
 * 冒泡排序逐轮追踪器（教学 / 调试辅助）
 *
 * 与 bubbleSort.js 中的实现保持完全一致的算法步骤，
 * 额外记录每一轮、每一次比较的中间状态，便于与
 * bubbleSort-flowchart.md 中的流程图节点一一对照：
 *
 * - C：复制数组（不修改原数组）
 * - F / K：外层轮次 i
 * - G：每轮重置 swapped 标志位
 * - H / I / M：内层扫描 j
 * - L：比较 result[j] > result[j + 1]
 * - N / O：交换并标记 swapped = true
 * - J / BRK：一轮无交换则提前 break
 * - R：返回排序结果
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {{original: number[], result: number[], rounds: Array}}
 */
export function traceBubbleSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const original = [...arr];
  const result = [...arr];
  const n = result.length;
  const rounds = [];

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    const comparisons = [];

    for (let j = 0; j < n - 1 - i; j++) {
      const left = result[j];
      const right = result[j + 1];
      const didSwap = left > right;

      if (didSwap) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
        swapped = true;
      }

      comparisons.push({ j, left, right, didSwap, state: [...result] });
    }

    rounds.push({ i, comparisons, swapped, state: [...result] });

    // J / BRK：一整轮没有发生交换，说明数组已经有序，提前结束
    if (!swapped) {
      break;
    }
  }

  return { original, result, rounds };
}

/**
 * 把追踪结果格式化为可读文本
 *
 * @param {{original: number[], result: number[], rounds: Array}} trace
 * @returns {string}
 */
export function formatTrace(trace) {
  const { original, result, rounds } = trace;
  const lines = [];

  lines.push(`原始数组：${original.join(', ')}`);

  for (const round of rounds) {
    const lastJ = round.comparisons.length - 1;
    lines.push(`── 第 ${round.i} 轮（比较区间 j = 0…${lastJ}）──`);

    for (const c of round.comparisons) {
      const action = c.didSwap ? '交换' : '不交换';
      lines.push(`  j=${c.j}: ${c.left} > ${c.right} → ${action} → [${c.state.join(', ')}]`);
    }

    if (!round.swapped) {
      lines.push('  本轮无交换 → 数组已有序，break 提前结束');
    } else {
      lines.push(
        `  本轮结束 → [${round.state.join(', ')}]（末尾 ${round.i + 1} 个元素已就位）`
      );
    }
  }

  lines.push(`排序结果：${result.join(', ')}`);
  return lines.join('\n');
}

export default traceBubbleSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argv = process.argv[2];
  const sample = argv
    ? argv
        .split(',')
        .map((value) => Number(value.trim()))
        .filter((value) => !Number.isNaN(value))
    : [64, 34, 25, 12, 22, 11, 90];

  console.log('Bubble Sort Trace');
  console.log(formatTrace(traceBubbleSort(sample)));

  // 与库函数结果做一次一致性校验
  const expected = bubbleSort(sample);
  const actual = traceBubbleSort(sample).result;
  console.log(
    `与 bubbleSort() 结果一致：${expected.length === actual.length && expected.every((v, i) => v === actual[i])}`
  );
}
