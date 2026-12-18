package sorting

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
 * - 空间复杂度：O(n)（返回新列表；原地操作辅助空间为 O(1)）
 * - 稳定性：稳定
 *
 * 对应 JS 实现：insertionSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> insertionSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    val result = arr.toMutableList()
    val n = result.size

    for (i in 1 until n) {
        val current = result[i]
        var j = i - 1
        while (j >= 0 && comparator.compare(result[j], current) > 0) {
            result[j + 1] = result[j]
            j--
        }
        result[j + 1] = current
    }

    return result
}

/**
 * 插入排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun insertionSortInPlace(arr: IntArray) {
    for (i in 1 until arr.size) {
        val current = arr[i]
        var j = i - 1
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j]
            j--
        }
        arr[j + 1] = current
    }
}
