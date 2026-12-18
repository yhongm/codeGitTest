import { pathToFileURL } from 'node:url';

/**
 * 冒泡排序 (Bubble Sort)
 *
 * 原理：重复遍历数组，依次比较相邻的两个元素，如果顺序错误就交换它们，
 * 每一轮会将当前未排序部分的最大元素“冒泡”到末尾。
 * 若某轮遍历未发生任何交换，说明数组已有序，可提前结束。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n)（已有序）
 * - 平均时间复杂度：O(n²)
 * - 最坏时间复杂度：O(n²)
 * - 空间复杂度：O(n)（纯函数复制新数组；原地操作辅助空间为 O(1)）
 * - 稳定性：稳定
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 * @throws {TypeError} 入参不是数组
 *
 * 流程图与逐轮执行说明见文档：bubbleSort-flowchart.md
 * 逐轮比较/交换过程可用追踪器观察：node bubbleSort-trace.js
 */
export function bubbleSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
        swapped = true;
      }
    }
    if (!swapped) {
      break;
    }
  }

  return result;
}

export default bubbleSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [64, 34, 25, 12, 22, 11, 90];
  console.log('Bubble Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', bubbleSort(sample));
}
