# Kotlin 版排序算法（kt/）

本目录是仓库 JS 版排序算法的 **Kotlin / JVM** 实现，作为独立的 Gradle 模块与根目录的 Node.js 模块互不干扰。

## 目录结构

```text
kt/
├── build.gradle.kts            # Gradle 构建脚本（Kotlin JVM 1.9.22 + JUnit5）
├── settings.gradle.kts         # 模块名 sorting-algorithms-kt
├── .gitignore                  # 忽略 build/ .gradle/ 等构建产物
├── src/main/kotlin/sorting/    # 算法实现
│   ├── BubbleSort.kt           # 冒泡排序
│   ├── SelectionSort.kt        # 选择排序
│   ├── InsertionSort.kt        # 插入排序
│   ├── ShellSort.kt            # 希尔排序
│   ├── MergeSort.kt            # 归并排序
│   ├── QuickSort.kt            # 快速排序
│   ├── HeapSort.kt             # 堆排序
│   ├── CountingSort.kt         # 计数排序
│   └── Demo.kt                 # 演示入口（main 函数）
└── src/test/kotlin/sorting/
    └── SortingAlgorithmsTest.kt # JUnit5 单元测试
```

## 实现约定

与 JS 版本一一对应，并保持同样的「纯函数」语义：

1. **不修改入参**：主函数 `xxxSort(arr: List<T>, comparator)` 复制输入后排序，返回新的 `List<T>`；
2. **泛型 + 比较器**：除计数排序外，所有算法均为 `fun <T : Comparable<T>> xxxSort(arr: List<T>, comparator: Comparator<T> = naturalOrder()): List<T>`，支持传入自定义比较器（如降序）；
3. **原地版本**：每个算法额外提供 `xxxSortInPlace(arr: IntArray)`，直接对整型数组原地排序；
4. **Kotlin 惯用法**：使用 `Comparable` 约束、`naturalOrder()` 默认比较器，替代 JS 中的 `TypeError` 入参校验（类型系统已在编译期保证）。

## 与 JS 实现的对应关系

| 算法 | Kotlin 文件 | 对应 JS 文件 | 稳定性 |
| --- | --- | --- | --- |
| 冒泡排序 | `BubbleSort.kt` | `bubbleSort.js` | 稳定 |
| 选择排序 | `SelectionSort.kt` | `selectionSort.js` | 不稳定 |
| 插入排序 | `InsertionSort.kt` | `insertionSort.js` | 稳定 |
| 希尔排序 | `ShellSort.kt` | `shellSort.js` | 不稳定 |
| 归并排序 | `MergeSort.kt` | `mergeSort.js` | 稳定 |
| 快速排序 | `QuickSort.kt` | `quickSort.js` | 不稳定 |
| 堆排序 | `HeapSort.kt` | `heapSort.js` | 不稳定 |
| 计数排序 | `CountingSort.kt` | `countingSort.js` | 稳定 |

> 复杂度与根目录 `README.md` 中的表格完全一致（最好 / 平均 / 最坏时间复杂度、原地辅助空间、稳定性）。

## 运行方式

```bash
cd kt

# 运行演示程序（打印 8 种算法的排序结果、降序示例与原地版本）
gradle run

# 运行单元测试（JUnit5）
gradle test

# 打包为可执行 jar
gradle build
```

> 环境要求：JDK 17+（构建脚本使用 `jvmToolchain(17)`）、Gradle 8.x。
