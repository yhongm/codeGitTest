import { pathToFileURL } from 'node:url';

/**
 * 计数排序 (Counting Sort)
 *
 * 原理：非基于比较的排序算法，统计每个整数出现的次数，
 * 通过前缀和确定每个元素在输出数组中的位置。支持包含负整数的数组。
 * 适用范围：仅适用于整数数组，且数值范围 (max - min) 不宜过大。
 *
 * 复杂度（k 为整数范围 max - min + 1）：
 * - 最好时间复杂度：O(n + k)
 * - 平均时间复杂度：O(n + k)
 * - 最坏时间复杂度：O(n + k)
 * - 空间复杂度：O(n + k)
 * - 稳定性：稳定
 *
 * @param {number[]} arr 待排序的整数数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 */
export function countingSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  if (arr.length <= 1) {
    return [...arr];
  }

  let min = arr[0];
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    if (!Number.isInteger(val)) {
      throw new TypeError('Counting sort only supports integer arrays');
    }
    if (val < min) min = val;
    if (val > max) max = val;
  }

  const range = max - min + 1;
  const count = new Array(range).fill(0);

  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }

  // 计算前缀和以保持稳定性
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }

  const result = new Array(arr.length);
  // 从后向前遍历原数组，保证相同元素的相对顺序不变
  for (let i = arr.length - 1; i >= 0; i--) {
    const val = arr[i];
    const index = --count[val - min];
    result[index] = val;
  }

  return result;
}

export default countingSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [4, -2, 2, 8, 3, -1, 3, 1];
  console.log('Counting Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', countingSort(sample));
}
