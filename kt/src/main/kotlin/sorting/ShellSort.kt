package sorting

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
 * - 空间复杂度：O(n)（返回新列表；原地操作辅助空间为 O(1)）
 * - 稳定性：不稳定
 *
 * 对应 JS 实现：shellSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> shellSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    val result = arr.toMutableList()
    val n = result.size

    var gap = n / 2
    while (gap > 0) {
        for (i in gap until n) {
            val current = result[i]
            var j = i
            while (j >= gap && comparator.compare(result[j - gap], current) > 0) {
                result[j] = result[j - gap]
                j -= gap
            }
            result[j] = current
        }
        gap /= 2
    }

    return result
}

/**
 * 希尔排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun shellSortInPlace(arr: IntArray) {
    val n = arr.size

    var gap = n / 2
    while (gap > 0) {
        for (i in gap until n) {
            val current = arr[i]
            var j = i
            while (j >= gap && arr[j - gap] > current) {
                arr[j] = arr[j - gap]
                j -= gap
            }
            arr[j] = current
        }
        gap /= 2
    }
}
