package sorting

/**
 * 维护大顶堆性质（下沉操作）
 *
 * @param arr 堆数组
 * @param heapSize 当前堆中有效元素个数
 * @param rootIndex 根节点下标
 * @param comparator 比较器
 */
private fun <T : Comparable<T>> heapify(
    arr: MutableList<T>,
    heapSize: Int,
    rootIndex: Int,
    comparator: Comparator<T>,
) {
    var largest = rootIndex
    val left = 2 * rootIndex + 1
    val right = 2 * rootIndex + 2

    if (left < heapSize && comparator.compare(arr[left], arr[largest]) > 0) {
        largest = left
    }
    if (right < heapSize && comparator.compare(arr[right], arr[largest]) > 0) {
        largest = right
    }

    if (largest != rootIndex) {
        val temp = arr[rootIndex]; arr[rootIndex] = arr[largest]; arr[largest] = temp
        heapify(arr, heapSize, largest, comparator)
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
 * - 空间复杂度：O(n)（返回新列表；原地操作辅助空间为 O(1)）
 * - 稳定性：不稳定
 *
 * 对应 JS 实现：heapSort.js
 *
 * @param arr 待排序的列表（不会被修改）
 * @param comparator 比较器，默认自然序（升序）
 * @return 升序排列的新列表
 */
fun <T : Comparable<T>> heapSort(
    arr: List<T>,
    comparator: Comparator<T> = naturalOrder(),
): List<T> {
    val result = arr.toMutableList()
    val n = result.size

    // 从最后一个非叶子节点开始自底向上建堆
    for (i in n / 2 - 1 downTo 0) {
        heapify(result, n, i, comparator)
    }

    // 依次将堆顶元素移至末尾并重新维护大顶堆
    for (i in n - 1 downTo 1) {
        val temp = result[0]; result[0] = result[i]; result[i] = temp
        heapify(result, i, 0, comparator)
    }

    return result
}

/**
 * 堆排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun heapSortInPlace(arr: IntArray) {
    val result = arr.toMutableList()
    val n = result.size

    for (i in n / 2 - 1 downTo 0) {
        heapify(result, n, i, naturalOrder())
    }

    for (i in n - 1 downTo 1) {
        val temp = result[0]; result[0] = result[i]; result[i] = temp
        heapify(result, i, 0, naturalOrder())
    }

    for (i in result.indices) {
        arr[i] = result[i]
    }
}
