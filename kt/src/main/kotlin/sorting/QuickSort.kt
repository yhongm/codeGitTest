package sorting

/**
 * 原地分区辅助函数（采用三数取中，避免有序数组退化为 O(n²)）
 *
 * @param arr 待分区数组
 * @param low 分区区间左端点（闭区间）
 * @param high 分区区间右端点（闭区间）
 * @param comparator 比较器
 * @return 基准元素最终所在索引
 */
private fun <T : Comparable<T>> partition(
    arr: MutableList<T>,
    low: Int,
    high: Int,
    comparator: Comparator<T>,
): Int {
    val mid = low + (high - low) / 2
    if (comparator.compare(arr[mid], arr[low]) < 0) {
        val temp = arr[low]; arr[low] = arr[mid]; arr[mid] = temp
    }
    if (comparator.compare(arr[high], arr[low]) < 0) {
        val temp = arr[low]; arr[low] = arr[high]; arr[high] = temp
    }
    if (comparator.compare(arr[mid], arr[high]) < 0) {
        val temp = arr[high]; arr[high] = arr[mid]; arr[mid] = temp
    }

    val pivot = arr[high]
    var i = low - 1

    for (j in low until high) {
        if (comparator.compare(arr[j], pivot) <= 0) {
            i++
            val temp = arr[i]; arr[i] = arr[j]; arr[j] = temp
        }
    }

    val temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp
    return i + 1
}

private fun <T : Comparable<T>> quickSortInPlace(
    arr: MutableList<T>,
    low: Int,
    high: Int,
    comparator: Comparator<T>,
) {
    if (low < high) {
        val pivotIndex = partition(arr, low, high, comparator)
        quickSortInPlace(arr, low, pivotIndex - 1, comparator)
        quickSortInPlace(arr, pivotIndex + 1, high, comparator)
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
 * - 空间复杂度：O(n)（返回新列表；递归栈空间 O(log n)）
 * - 稳定性：不稳定
 *
 * 对应 JS 实现：quickSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> quickSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    val result = arr.toMutableList()
    if (result.size > 1) {
        quickSortInPlace(result, 0, result.size - 1, comparator)
    }
    return result
}

/**
 * 快速排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun quickSortInPlace(arr: IntArray) {
    val result = arr.toMutableList()
    if (result.size > 1) {
        quickSortInPlace(result, 0, result.size - 1, naturalOrder())
    }
    for (i in result.indices) {
        arr[i] = result[i]
    }
}
