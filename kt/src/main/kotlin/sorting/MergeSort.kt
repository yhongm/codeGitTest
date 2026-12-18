package sorting

/**
 * 归并排序 (Merge Sort)
 *
 * 原理：采用分治法，将列表递归拆分为两半分别排序，
 * 再将两个有序子列表合并为一个有序列表。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n log n)
 * - 平均时间复杂度：O(n log n)
 * - 最坏时间复杂度：O(n log n)
 * - 空间复杂度：O(n)
 * - 稳定性：稳定
 *
 * 对应 JS 实现：mergeSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> mergeSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    if (arr.size <= 1) {
        return arr.toList()
    }

    val mid = arr.size / 2
    val left = mergeSort(arr.subList(0, mid).toList(), comparator)
    val right = mergeSort(arr.subList(mid, arr.size).toList(), comparator)

    return merge(left, right, comparator)
}

/**
 * 合并两个已升序排列的列表
 *
 * 使用 <= 语义（相等时优先取左侧）以保证排序稳定性。
 */
private fun <T : Comparable<T>> merge(
    left: List<T>,
    right: List<T>,
    comparator: Comparator<T>,
): List<T> {
    val merged = ArrayList<T>(left.size + right.size)
    var i = 0
    var j = 0

    while (i < left.size && j < right.size) {
        if (comparator.compare(left[i], right[j]) <= 0) {
            merged.add(left[i++])
        } else {
            merged.add(right[j++])
        }
    }
    while (i < left.size) {
        merged.add(left[i++])
    }
    while (j < right.size) {
        merged.add(right[j++])
    }

    return merged
}

/**
 * 归并排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun mergeSortInPlace(arr: IntArray) {
    val buffer = arr.copyOf()
    mergeSortRange(arr, buffer, 0, arr.size)
}

private fun mergeSortRange(arr: IntArray, buffer: IntArray, left: Int, right: Int) {
    if (right - left <= 1) {
        return
    }

    val mid = left + (right - left) / 2
    mergeSortRange(arr, buffer, left, mid)
    mergeSortRange(arr, buffer, mid, right)

    // 将已排序的区间同步到辅助缓冲区，再从中合并回 arr
    for (p in left until right) {
        buffer[p] = arr[p]
    }

    var i = left
    var j = mid
    var k = left
    while (i < mid && j < right) {
        if (buffer[i] <= buffer[j]) {
            arr[k++] = buffer[i++]
        } else {
            arr[k++] = buffer[j++]
        }
    }
    while (i < mid) {
        arr[k++] = buffer[i++]
    }
    while (j < right) {
        arr[k++] = buffer[j++]
    }
}
