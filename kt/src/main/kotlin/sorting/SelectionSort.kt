package sorting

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
 * - 空间复杂度：O(n)（返回新列表；原地操作辅助空间为 O(1)）
 * - 稳定性：不稳定
 *
 * 对应 JS 实现：selectionSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> selectionSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    val result = arr.toMutableList()
    val n = result.size

    for (i in 0 until n - 1) {
        var minIndex = i
        for (j in i + 1 until n) {
            if (comparator.compare(result[j], result[minIndex]) < 0) {
                minIndex = j
            }
        }
        if (minIndex != i) {
            val temp = result[i]
            result[i] = result[minIndex]
            result[minIndex] = temp
        }
    }

    return result
}

/**
 * 选择排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun selectionSortInPlace(arr: IntArray) {
    val n = arr.size

    for (i in 0 until n - 1) {
        var minIndex = i
        for (j in i + 1 until n) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j
            }
        }
        if (minIndex != i) {
            val temp = arr[i]
            arr[i] = arr[minIndex]
            arr[minIndex] = temp
        }
    }
}
