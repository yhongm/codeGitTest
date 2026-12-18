package sorting

/**
 * 排序算法演示入口。
 *
 * 运行方式（在 `kt/` 目录下）：
 * ```bash
 * ./gradlew run
 * ```
 *
 * 演示 JS 版本同名的 8 种排序算法，并展示“纯函数（返回新列表）”与
 * “原地版本（修改 IntArray）”两种调用形态。
 */
fun main() {
    val nums = listOf(38, 27, 43, 3, 9, 82, 10)

    println("原始数据：$nums")
    println("=".repeat(52))

    println("冒泡排序 bubbleSort      → ${bubbleSort(nums)}")
    println("选择排序 selectionSort   → ${selectionSort(nums)}")
    println("插入排序 insertionSort   → ${insertionSort(nums)}")
    println("希尔排序 shellSort       → ${shellSort(nums)}")
    println("归并排序 mergeSort       → ${mergeSort(nums)}")
    println("快速排序 quickSort       → ${quickSort(nums)}")
    println("堆排序   heapSort        → ${heapSort(nums)}")
    println("计数排序 countingSort    → ${countingSort(nums)}")

    println("=".repeat(52))

    // 自定义比较器：降序
    val descending = Comparator<Int> { a, b -> b.compareTo(a) }
    println("快速排序（降序）          → ${quickSort(nums, descending)}")

    // 原地版本：直接修改 IntArray
    val arr = intArrayOf(38, 27, 43, 3, 9, 82, 10)
    bubbleSortInPlace(arr)
    println("冒泡排序（原地 IntArray） → ${arr.toList()}")
}
