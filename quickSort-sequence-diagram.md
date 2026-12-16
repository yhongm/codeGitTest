# 快速排序时序图

本文档描述 `quickSort.js` 中快速排序的调用与递归过程。图中的数组分区逻辑与源码实现保持一致：使用三数取中确定基准值，再递归处理左右子区间。

```mermaid
sequenceDiagram
    autonumber
    actor Caller as 调用方
    participant QuickSort as quickSort
    participant QuickSortInPlace as quickSortInPlace
    participant Partition as partition

    Caller->>QuickSort: quickSort(arr)
    activate QuickSort
    QuickSort->>QuickSort: result = [...arr]
    QuickSort->>QuickSortInPlace: quickSortInPlace(result, 0, result.length - 1)
    activate QuickSortInPlace

    loop 当 low < high 时处理当前区间
        QuickSortInPlace->>Partition: partition(arr, low, high)
        activate Partition
        Partition->>Partition: mid = low + floor((high - low) / 2)
        Partition->>Partition: 三数取中，按条件交换 arr[low]、arr[mid]、arr[high]
        Partition->>Partition: pivot = arr[high]，i = low - 1

        loop j 从 low 遍历到 high - 1
            Partition->>Partition: 判断 arr[j] <= pivot
            alt 条件成立
                Partition->>Partition: i++，交换 arr[i] 与 arr[j]
            end
        end

        Partition->>Partition: 将基准值交换到最终位置 arr[i + 1]
        Partition-->>QuickSortInPlace: 返回 pivotIndex = i + 1
        deactivate Partition

        QuickSortInPlace->>QuickSortInPlace: 递归排序左区间 [low, pivotIndex - 1]
        QuickSortInPlace->>QuickSortInPlace: 递归排序右区间 [pivotIndex + 1, high]
    end

    deactivate QuickSortInPlace
    QuickSort-->>Caller: 返回升序数组 result
    deactivate QuickSort
```

## 流程说明

1. `quickSort` 复制输入数组，保证不修改调用方传入的原数组。
2. `quickSortInPlace` 判断当前区间是否需要继续排序，并调用 `partition` 完成一次分区。
3. `partition` 先通过三数取中调整区间端点，再以 `arr[high]` 作为基准值，将不大于基准值的元素移动到左侧。
4. 基准值被交换到其最终位置，`quickSortInPlace` 依次递归处理基准值左侧和右侧区间。
5. 当前区间长度小于 2 时停止递归，最终得到升序数组。
