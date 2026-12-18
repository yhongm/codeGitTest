package sorting

/**
 * 计数排序 (Counting Sort)
 *
 * 原理：非基于比较的排序算法，统计每个整数出现的次数，
 * 通过前缀和确定每个元素在输出数组中的位置。支持包含负整数的数组。
 * 适用范围：仅适用于整数数组，且数值范围 (max - min) 不宜过大。
 *
 * 复杂度（k 为整数范围 max - min + 1）：
 * - 最好时间复杂度：O(n + k)
 * - 平均时间复杂度：O(n + k)
 * - 最坏时间复杂度：O(n + k)
 * - 空间复杂度：O(n + k)
 * - 稳定性：稳定
 *
 * 对应 JS 实现：countingSort.js
 *
 * @param arr 待排序的整数列表（不会被修改）
 * @return 升序排列的新列表
 */
fun countingSort(arr: List<Int>): List<Int> {
    if (arr.size <= 1) {
        return arr.toList()
    }

    var min = arr[0]
    var max = arr[0]
    for (value in arr) {
        if (value < min) min = value
        if (value > max) max = value
    }

    val range = max - min + 1
    val count = IntArray(range)

    for (value in arr) {
        count[value - min]++
    }

    // 计算前缀和以保持稳定性
    for (i in 1 until range) {
        count[i] += count[i - 1]
    }

    val result = IntArray(arr.size)
    // 从后向前遍历原列表，保证相同元素的相对顺序不变
    for (i in arr.indices.reversed()) {
        val value = arr[i]
        val index = --count[value - min]
        result[index] = value
    }

    return result.toList()
}

/**
 * 计数排序（原地版本，直接修改 IntArray）
 *
 * @param arr 待排序的整型数组（原地修改）
 */
fun countingSortInPlace(arr: IntArray) {
    if (arr.size <= 1) {
        return
    }

    var min = arr[0]
    var max = arr[0]
    for (value in arr) {
        if (value < min) min = value
        if (value > max) max = value
    }

    val range = max - min + 1
    val count = IntArray(range)

    for (value in arr) {
        count[value - min]++
    }

    for (i in 1 until range) {
        count[i] += count[i - 1]
    }

    val result = IntArray(arr.size)
    for (i in arr.indices.reversed()) {
        val value = arr[i]
        val index = --count[value - min]
        result[index] = value
    }

    arr.set(result)
}
