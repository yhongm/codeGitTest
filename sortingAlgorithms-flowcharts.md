# JavaScript 排序算法流程图

本文档为项目中的 8 种排序算法绘制流程图，流程与对应源码保持一致。所有导出函数都会先校验数组，然后复制输入数组；排序过程不会修改调用方传入的原数组。

## 冒泡排序

源码：[`bubbleSort.js`](./bubbleSort.js)

> 冒泡排序的详细流程说明（含分层结构图、源码对照、执行过程示例、边界行为、常见疑问、伪代码节点映射与自查清单）见[冒泡排序流程图](./bubbleSort-flowchart.md)；若想逐次观察每一次「比较 / 交换」，可运行配套追踪器 [`bubbleSort-trace.js`](./bubbleSort-trace.js)（`node bubbleSort-trace.js 5,4,3,2,1`，输出与流程图节点逐条对应）。

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C["复制数组：result = [...arr]"]
    C --> D["n = result.length"]
    D --> F{"i < n - 1？"}
    F -- 否 --> R["返回 result"]
    R --> Z
    F -- 是 --> G["swapped = false"]
    G --> H["j = 0"]
    H --> I{"j < n - 1 - i？"}
    I -- 否 --> J{"本轮发生交换？"}
    J -- 否 --> BRK["break 提前结束"]
    BRK --> R
    J -- 是 --> K["i = i + 1"]
    K --> F
    I -- 是 --> L{"result[j] > result[j + 1]？"}
    L -- 否 --> M["j = j + 1"]
    M --> I
    L -- 是 --> N["交换 result[j] 与 result[j + 1]"]
    N --> O["swapped = true"]
    O --> M
```

## 选择排序

源码：[`selectionSort.js`](./selectionSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C["复制数组：result = [...arr]"]
    C --> D["n = result.length"]
    D --> F{"i < n - 1？"}
    F -- 否 --> R["返回 result"]
    R --> Z
    F -- 是 --> G["minIndex = i"]
    G --> H["j = i + 1"]
    H --> I{"j < n？"}
    I -- 否 --> J{"minIndex != i？"}
    J -- 否 --> K["i = i + 1"]
    K --> F
    J -- 是 --> L["交换 result[i] 与 result[minIndex]"]
    L --> K
    I -- 是 --> M{"result[j] < result[minIndex]？"}
    M -- 否 --> N["j = j + 1"]
    N --> I
    M -- 是 --> O["minIndex = j"]
    O --> N
```

## 插入排序

源码：[`insertionSort.js`](./insertionSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C["复制数组：result = [...arr]"]
    C --> D["n = result.length；i = 1"]
    D --> F{"i < n？"}
    F -- 否 --> R["返回 result"]
    R --> Z
    F -- 是 --> G["current = result[i]；j = i - 1"]
    G --> H{"j >= 0 且 result[j] > current？"}
    H -- 是 --> I["result[j + 1] = result[j]"]
    I --> J["j = j - 1"]
    J --> H
    H -- 否 --> K["result[j + 1] = current"]
    K --> L["i = i + 1"]
    L --> F
```

## 希尔排序

源码：[`shellSort.js`](./shellSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C["复制数组：result = [...arr]"]
    C --> D["n = result.length；gap = floor(n / 2)"]
    D --> F{"gap > 0？"}
    F -- 否 --> R["返回 result"]
    R --> Z
    F -- 是 --> G["i = gap"]
    G --> H{"i < n？"}
    H -- 否 --> I["gap = floor(gap / 2)"]
    I --> F
    H -- 是 --> J["current = result[i]；j = i"]
    J --> K{"j >= gap 且 result[j - gap] > current？"}
    K -- 是 --> L["result[j] = result[j - gap]"]
    L --> M["j = j - gap"]
    M --> K
    K -- 否 --> N["result[j] = current"]
    N --> O["i = i + 1"]
    O --> H
```

## 归并排序

源码：[`mergeSort.js`](./mergeSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C{"arr.length <= 1？"}
    C -- 是 --> C1["返回副本 [...arr]"]
    C1 --> Z
    C -- 否 --> D["mid = floor(arr.length / 2)"]
    D --> E["left = mergeSort(arr.slice(0, mid))"]
    E --> F["right = mergeSort(arr.slice(mid))"]
    F --> G["初始化 merged、i = 0、j = 0"]
    G --> H{"left 和 right 都还有元素？"}
    H -- 否 --> I["追加 left 的剩余元素"]
    I --> J["追加 right 的剩余元素"]
    J --> K["返回 merged"]
    K --> Z
    H -- 是 --> L{"left[i] <= right[j]？"}
    L -- 是 --> M["把 left[i] 放入 merged；i = i + 1"]
    M --> G
    L -- 否 --> N["把 right[j] 放入 merged；j = j + 1"]
    N --> G
```

合并时优先选择 `left[i]`，因此相等元素保持原有相对顺序，归并排序是稳定排序。

## 快速排序

源码：[`quickSort.js`](./quickSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C["复制数组：result = [...arr]"]
    C --> D["quickSortInPlace(result, 0, result.length - 1)"]
    D --> E["返回 result"]
    E --> Z

    subgraph QS["quickSortInPlace(arr, low, high)"]
        F{"low < high？"}
        F -- 否 --> G["返回"]
        F -- 是 --> H["调用 partition(arr, low, high)"]
        H --> I["得到 pivotIndex"]
        I --> J["递归处理 [low, pivotIndex - 1]"]
        J --> K["递归处理 [pivotIndex + 1, high]"]
        K --> G
    end

    subgraph PS["partition(arr, low, high)"]
        L["mid = low + floor((high - low) / 2)"]
        L --> M["比较并交换 low、mid、high，使三数有序"]
        M --> N["pivot = arr[high]；i = low - 1"]
        N --> O["j = low"]
        O --> P{"j < high？"}
        P -- 否 --> Q["交换 pivot 与 arr[i + 1]"]
        Q --> R["返回 i + 1"]
        P -- 是 --> S{"arr[j] <= pivot？"}
        S -- 否 --> T["j = j + 1"]
        T --> P
        S -- 是 --> U["i = i + 1；交换 arr[i] 与 arr[j]"]
        U --> T
    end
```

调用与递归过程的详细描述见[快速排序时序图](./quickSort-sequence-diagram.md)。

## 堆排序

源码：[`heapSort.js`](./heapSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C["复制数组：result = [...arr]"]
    C --> D["n = result.length；i = floor(n / 2) - 1"]
    D --> F{"i >= 0？"}
    F -- 是 --> G["heapify(result, n, i)"]
    G --> H["i = i - 1"]
    H --> F
    F -- 否 --> I["i = n - 1"]
    I --> J{"i > 0？"}
    J -- 否 --> R["返回 result"]
    R --> Z
    J -- 是 --> K["交换 result[0] 与 result[i]"]
    K --> L["heapify(result, i, 0)"]
    L --> M["i = i - 1"]
    M --> J

    subgraph HF["heapify(arr, size, root)"]
        N["largest = root；left = 2 × root + 1；right = 2 × root + 2"]
        N --> O{"left < size 且 arr[left] > arr[largest]？"}
        O -- 是 --> P["largest = left"]
        O -- 否 --> Q{"right < size 且 arr[right] > arr[largest]？"}
        P --> Q
        Q -- 是 --> R1["largest = right"]
        Q -- 否 --> S{"largest != root？"}
        R1 --> S
        S -- 否 --> T["返回"]
        S -- 是 --> U["交换 arr[root] 与 arr[largest]"]
        U --> V["递归 heapify(arr, size, largest)"]
        V --> T
    end
```

## 计数排序

源码：[`countingSort.js`](./countingSort.js)

```mermaid
flowchart TD
    A([开始]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError"]
    E1 --> Z([结束])
    B -- 是 --> C{"arr.length <= 1？"}
    C -- 是 --> C1["返回副本 [...arr]"]
    C1 --> Z
    C -- 否 --> D["min = arr[0]；max = arr[0]"]
    D --> E["i = 0"]
    E --> F{"i < arr.length？"}
    F -- 是 --> G{"arr[i] 是整数？"}
    G -- 否 --> H["抛出 TypeError"]
    H --> Z
    G -- 是 --> I["更新 min 和 max"]
    I --> J["i = i + 1"]
    J --> F
    F -- 否 --> K["range = max - min + 1"]
    K --> L["创建长度为 range 的计数数组 count"]
    L --> M["i = 0"]
    M --> N{"i < arr.length？"}
    N -- 是 --> O["count[arr[i] - min] 加 1"]
    O --> P["i = i + 1"]
    P --> N
    N -- 否 --> Q["i = 1"]
    Q --> R{"i < range？"}
    R -- 是 --> S["count[i] = count[i] + count[i - 1]"]
    S --> T["i = i + 1"]
    T --> R
    R -- 否 --> U["创建结果数组 result"]
    U --> V["i = arr.length - 1"]
    V --> W{"i >= 0？"}
    W -- 是 --> X["index = --count[arr[i] - min]"]
    X --> Y["result[index] = arr[i]"]
    Y --> AA["i = i - 1"]
    AA --> W
    W -- 否 --> AB["返回 result"]
    AB --> Z
```

计数排序仅支持整数。负整数通过 `min` 偏移量映射到计数数组；反向填充结果并使用前缀和，可以保持相同元素的相对顺序。

## 算法选择概览

```mermaid
flowchart TD
    A["选择排序算法"] --> B{"数据是否全部为整数？"}
    B -- 否 --> C["选择比较排序"]
    B -- 是 --> D{"整数范围 max - min 是否较小？"}
    D -- 是 --> E["计数排序：O(n + k)"]
    D -- 否 --> C
    C --> F{"是否要求稳定排序？"}
    F -- 是 --> G{"数据规模是否较大？"}
    G -- 是 --> H["归并排序：稳定，O(n log n)"]
    G -- 否 --> I["插入排序：简单、稳定，O(n²)"]
    F -- 否 --> J{"是否原地排序且不要求稳定？"}
    J -- 是 --> K["快速排序或堆排序"]
    J -- 否 --> H
```
