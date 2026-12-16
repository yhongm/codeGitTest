import { pathToFileURL } from 'node:url';

/**
 * 选择排序 (Selection Sort)
 *
 * 原理：每次从未排序序列中找到最小的元素，放到已排序序列的末尾，
 * 直到所有元素均排序完毕。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n²)
 * - 平均时间复杂度：O(n²)
 * - 最坏时间复杂度：O(n²)
 * - 空间复杂度：O(n)（纯函数复制新数组；原地操作辅助空间为 O(1)）
 * - 稳定性：不稳定
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 */
export function selectionSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (result[j] < result[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [result[i], result[minIndex]] = [result[minIndex], result[i]];
    }
  }

  return result;
}

export default selectionSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [64, 25, 12, 22, 11];
  console.log('Selection Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', selectionSort(sample));
}
