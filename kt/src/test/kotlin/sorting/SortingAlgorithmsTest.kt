package sorting

import kotlin.test.Test
import kotlin.test.assertEquals

/**
 * 用于验证排序稳定性的测试数据：key 为排序键，id 记录原始顺序。
 *
 * 实现 [Comparable] 是因为排序函数以 `T : Comparable<T>` 作为类型约束。
 */
private data class Item(val key: Int, val id: Int) : Comparable<Item> {
    override fun compareTo(other: Item): Int = key.compareTo(other.key)
}

/**
 * 与 JS 版本（`sortingAlgorithms.*.test.js`）一一对应的 Kotlin 单元测试。
 *
 * 运行方式（在 `kt/` 目录下）：
 * ```bash
 * gradle test
 * ```
 */
class SortingAlgorithmsTest {

    /** 参与统一断言的 8 种排序算法（比较类 + 计数排序） */
    private val algorithms: List<Pair<String, (List<Int>) -> List<Int>>> = listOf(
        "bubbleSort" to { bubbleSort(it) },
        "selectionSort" to { selectionSort(it) },
        "insertionSort" to { insertionSort(it) },
        "shellSort" to { shellSort(it) },
        "mergeSort" to { mergeSort(it) },
        "quickSort" to { quickSort(it) },
        "heapSort" to { heapSort(it) },
        "countingSort" to { countingSort(it) },
    )

    @Test
    fun `所有算法对同一组数据排序结果一致`() {
        val input = listOf(38, 27, 43, 3, 9, 82, 10)
        val expected = input.sorted()
        for ((name, algorithm) in algorithms) {
            assertEquals(expected, algorithm(input), "$name 排序结果不正确")
        }
    }

    @Test
    fun `所有算法均不修改原列表`() {
        val input = listOf(5, 3, 1, 4, 2)
        val snapshot = input.toList()
        for ((_, algorithm) in algorithms) {
            algorithm(input)
        }
        assertEquals(snapshot, input, "排序过程中不应修改调用方传入的原列表")
    }

    @Test
    fun `边界用例_空列表与单元素`() {
        for ((name, algorithm) in algorithms) {
            assertEquals(emptyList(), algorithm(emptyList()), "$name 处理空列表异常")
            assertEquals(listOf(7), algorithm(listOf(7)), "$name 处理单元素异常")
        }
    }

    @Test
    fun `边界用例_已排序_逆序_重复值`() {
        val sorted = listOf(1, 2, 3, 4, 5)
        val reversed = listOf(5, 4, 3, 2, 1)
        val duplicated = listOf(3, 1, 3, 2, 1, 2, 3)
        for ((name, algorithm) in algorithms) {
            assertEquals(sorted, algorithm(sorted), "$name 处理已排序数组异常")
            assertEquals(sorted, algorithm(reversed), "$name 处理逆序数组异常")
            assertEquals(listOf(1, 1, 2, 2, 3, 3, 3), algorithm(duplicated), "$name 处理重复值异常")
        }
    }

    @Test
    fun `计数排序支持负整数`() {
        val input = listOf(3, -1, 0, -7, 3, 2)
        assertEquals(listOf(-7, -1, 0, 2, 3, 3), countingSort(input))
    }

    @Test
    fun `稳定排序保持相等元素的相对顺序`() {
        val items = listOf(
            Item(2, 0), Item(1, 1), Item(2, 2), Item(1, 3), Item(3, 4),
        )
        val byKey = Comparator<Item> { a, b -> a.key.compareTo(b.key) }

        assertEquals(
            listOf(0, 2),
            bubbleSort(items, byKey).filter { it.key == 2 }.map { it.id },
            "冒泡排序应保持稳定",
        )
        assertEquals(
            listOf(0, 2),
            insertionSort(items, byKey).filter { it.key == 2 }.map { it.id },
            "插入排序应保持稳定",
        )
        assertEquals(
            listOf(0, 2),
            mergeSort(items, byKey).filter { it.key == 2 }.map { it.id },
            "归并排序应保持稳定",
        )
        assertEquals(
            listOf(1, 1, 2, 2, 3),
            countingSort(items.map { it.key }),
            "计数排序应保持稳定",
        )
    }

    @Test
    fun `支持自定义比较器_降序`() {
        val input = listOf(3, 1, 4, 1, 5, 9, 2, 6)
        val expected = input.sortedDescending()
        val descending = Comparator<Int> { a, b -> b.compareTo(a) }

        assertEquals(expected, bubbleSort(input, descending))
        assertEquals(expected, selectionSort(input, descending))
        assertEquals(expected, insertionSort(input, descending))
        assertEquals(expected, shellSort(input, descending))
        assertEquals(expected, mergeSort(input, descending))
        assertEquals(expected, quickSort(input, descending))
        assertEquals(expected, heapSort(input, descending))
    }

    @Test
    fun `原地版本正确排序 IntArray`() {
        val expected = listOf(1, 2, 3, 4, 5, 6, 7)

        val bubble = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        bubbleSortInPlace(bubble)
        assertEquals(expected, bubble.toList())

        val selection = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        selectionSortInPlace(selection)
        assertEquals(expected, selection.toList())

        val insertion = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        insertionSortInPlace(insertion)
        assertEquals(expected, insertion.toList())

        val shell = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        shellSortInPlace(shell)
        assertEquals(expected, shell.toList())

        val merge = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        mergeSortInPlace(merge)
        assertEquals(expected, merge.toList())

        val quick = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        quickSortInPlace(quick)
        assertEquals(expected, quick.toList())

        val heap = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        heapSortInPlace(heap)
        assertEquals(expected, heap.toList())

        val counting = intArrayOf(5, 3, 7, 1, 6, 2, 4)
        countingSortInPlace(counting)
        assertEquals(expected, counting.toList())
    }
}
