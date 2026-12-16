import { pathToFileURL } from 'node:url';

/**
 * 插入排序 (Insertion Sort)
 *
 * 原理：构建有序序列，对于未排序数据，在已排序序列中从后向前扫描，
 * 找到相应位置并插入。对小规模或基本有序的数组非常高效。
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
 */
export function insertionSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const result = [...arr];
  const n = result.length;

  for (let i = 1; i < n; i++) {
    const current = result[i];
    let j = i - 1;
    while (j >= 0 && result[j] > current) {
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = current;
  }

  return result;
}

export default insertionSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [12, 11, 13, 5, 6];
  console.log('Insertion Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', insertionSort(sample));
}
