import { pathToFileURL } from 'node:url';

/**
 * 合并两个已升序排列的数组
 *
 * @param {number[]} left
 * @param {number[]} right
 * @returns {number[]}
 */
function merge(left, right) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    // 使用 <= 保证相等元素的相对顺序不变（稳定性）
    if (left[i] <= right[j]) {
      merged.push(left[i++]);
    } else {
      merged.push(right[j++]);
    }
  }

  while (i < left.length) {
    merged.push(left[i++]);
  }
  while (j < right.length) {
    merged.push(right[j++]);
  }

  return merged;
}

/**
 * 归并排序 (Merge Sort)
 *
 * 原理：采用分治法，将数组递归拆分为两半分别排序，
 * 再将两个有序子数组合并为一个有序数组。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n log n)
 * - 平均时间复杂度：O(n log n)
 * - 最坏时间复杂度：O(n log n)
 * - 空间复杂度：O(n)
 * - 稳定性：稳定
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 */
export function mergeSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  if (arr.length <= 1) {
    return [...arr];
  }

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

export default mergeSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [38, 27, 43, 3, 9, 82, 10];
  console.log('Merge Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', mergeSort(sample));
}
