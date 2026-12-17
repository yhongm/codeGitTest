import { pathToFileURL } from 'node:url';

/**
 * 维护大顶堆性质（下沉操作）   ddddssssxxxx
 *
 * @param {number[]} arr
 * @param {number} heapSize
 * @param {number} rootIndex
 */
function heapify(arr, heapSize, rootIndex) {
  let largest = rootIndex;
  const left = 2 * rootIndex + 1;
  const right = 2 * rootIndex + 2;

  if (left < heapSize && arr[left] > arr[largest]) {
    largest = left;
  }
  if (right < heapSize && arr[right] > arr[largest]) {
    largest = right;
  }

  if (largest !== rootIndex) {
    [arr[rootIndex], arr[largest]] = [arr[largest], arr[rootIndex]];
    heapify(arr, heapSize, largest);
  }
}

/**
 * 堆排序 (Heap Sort)
 *
 * 原理：利用大顶堆的数据结构，先将无序数组构建成大顶堆，
 * 然后反复将堆顶最大值与末尾元素交换，并缩小堆范围重新调整堆。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n log n)
 * - 平均时间复杂度：O(n log n)
 * - 最坏时间复杂度：O(n log n)
 * - 空间复杂度：O(n)（纯函数复制新数组；原地操作辅助空间为 O(1)）
 * - 稳定性：不稳定
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 */
export function heapSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const result = [...arr];
  const n = result.length;

  // 从最后一个非叶子节点开始自底向上建堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(result, n, i);
  }

  // 依次将堆顶元素移至末尾并重新维护大顶堆
  for (let i = n - 1; i > 0; i--) {
    [result[0], result[i]] = [result[i], result[0]];
    heapify(result, i, 0);
  }

  return result;
}

export default heapSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [12, 11, 13, 5, 6, 7];
  console.log('Heap Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', heapSort(sample));
}
