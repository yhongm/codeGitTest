package sorting

/**
 * 冒泡排序 (Bubble Sort)
 *
 * 原理：重复遍历列表，依次比较相邻的两个元素，若顺序错误则交换它们；
 * 每一轮会将当前未排序部分的最大元素“冒泡”到末尾。
 * 若某轮遍历未发生任何交换，说明列表已有序，可提前结束。
 *
 * 复杂度：
 * - 最好时间复杂度：O(n)（已有序）
 * - 平均时间复杂度：O(n²)
 * - 最坏时间复杂度：O(n²)
 * - 空间复杂度：O(n)（返回新列表；原地操作辅助空间为 O(1)）
 * - 稳定性：稳定
 *
 * 对应 JS 实现：bubbleSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> bubbleSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    val result = arr.toMutableList()
    val n = result.size

    for (i in 0 until n - 1) {
        var swapped = false
        for (j in 0 until n - 1 - i) {
            if (comparator.compare(result[j], result[j + 1]) > 0) {
                val temp = result[j]
                result[j] = result[j + 1]
                result[j + 1] = temp
                swapped = true
            }
        }
        if (!swapped) {
            break
        }
    }

    return result
}

/**
 * 冒泡排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun bubbleSortInPlace(arr: IntArray) {
    val n = arr.size

    for (i in 0 until n - 1) {
        var swapped = false
        for (j in 0 until n - 1 - i) {
            if (arr[j] > arr[j + 1]) {
                val temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                swapped = true
            }
        }
        if (!swapped) {
            break
        }
    }
}
