import { pathToFileURL } from 'node:url';

/**
 * 原地分区辅助函数（采用三数取中避免有序数组退化为 O(n²)）
 *
 * @param {number[]} arr
 * @param {number} low
 * @param {number} high
 * @returns {number} 基准元素最终所在索引
 */
function partition(arr, low, high) {
  const mid = low + Math.floor((high - low) / 2);
  if (arr[mid] < arr[low]) [arr[low], arr[mid]] = [arr[mid], arr[low]];
  if (arr[high] < arr[low]) [arr[low], arr[high]] = [arr[high], arr[low]];
  if (arr[mid] < arr[high]) [arr[mid], arr[high]] = [arr[high], arr[mid]];

  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

function quickSortInPlace(arr, low, high) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSortInPlace(arr, low, pivotIndex - 1);
    quickSortInPlace(arr, pivotIndex + 1, high);
  }
}

/**
 * 快速排序 (Quick Sort)
 *
 * 原理：采用分治策略，选择一个基准元素（pivot），将数组划分为小于等于基准
 * 和大于基准的两部分，再递归对两部分进行排序。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n log n)
 * - 平均时间复杂度：O(n log n)
 * - 最坏时间复杂度：O(n²)
 * - 空间复杂度：O(n)（纯函数复制新数组；递归栈空间 O(log n)）
 * - 稳定性：不稳定
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 */
export function quickSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const result = [...arr];
  quickSortInPlace(result, 0, result.length - 1);
  return result;
}

export default quickSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [10, 7, 8, 9, 1, 5];
  console.log('Quick Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', quickSort(sample));
}
