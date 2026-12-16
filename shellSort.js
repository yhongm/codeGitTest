import { pathToFileURL } from 'node:url';

/**
 * 希尔排序 (Shell Sort)
 *
 * 原理：插入排序的改进版（缩小增量排序）。先将整个待排序序列分割成若干子序列
 * 分别进行直接插入排序，随着增量逐渐减小，整个序列基本有序时再进行一次整体插入排序。
 *
 * 复杂度（采用 n/2 折半增量序列）：
 * - 最好时间复杂度：O(n log n)
 * - 平均时间复杂度：O(n^1.3 ~ n²)（取决于增量序列）
 * - 最坏时间复杂度：O(n²)
 * - 空间复杂度：O(n)（纯函数复制新数组；原地操作辅助空间为 O(1)）
 * - 稳定性：不稳定
 *
 * @param {number[]} arr 待排序的数字数组
 * @returns {number[]} 升序排列的新数组（不修改原数组）
 */
export function shellSort(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const result = [...arr];
  const n = result.length;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const current = result[i];
      let j = i;
      while (j >= gap && result[j - gap] > current) {
        result[j] = result[j - gap];
        j -= gap;
      }
      result[j] = current;
    }
  }

  return result;
}

export default shellSort;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const sample = [19, 2, 31, 45, 30, 11, 121, 27];
  console.log('Shell Sort');
  console.log('Original:', sample);
  console.log('Sorted:  ', shellSort(sample));
}
