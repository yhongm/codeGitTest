# JavaScript 常用排序算法集合  ssssaaaa

本项目使用 **ES Module** 实现了 8 种经典常用排序算法，每个算法独立为一个 `.js` 文件。所有实现均为**纯函数**（不修改原数组，返回升序排列的新数组），并附带复杂度说明与独立运行示例。

## 文件列表

| 算法名称 | 文件 | 简述 |
| --- | --- | --- |
| 冒泡排序 | [bubbleSort.js](./bubbleSort.js) | 相邻元素两两比较交换，带提前终止优化 |
| 选择排序 | [selectionSort.js](./selectionSort.js) | 每轮选出未排序区间最小值放到前端 |
| 插入排序 | [insertionSort.js](./insertionSort.js) | 将元素插入到已排序区间的合适位置 |
| 希尔排序 | [shellSort.js](./shellSort.js) | 按缩小增量分组进行插入排序 |
| 归并排序 | [mergeSort.js](./mergeSort.js) | 分治递归拆分后合并有序子数组 |
| 快速排序 | [quickSort.js](./quickSort.js) | 三数取中分区 + 分治递归 |
| 堆排序 | [heapSort.js](./heapSort.js) | 构建大顶堆并依次提取堆顶最大值 |
| 计数排序 | [countingSort.js](./countingSort.js) | 非比较排序，利用计数与前缀和排序（支持负整数） |

## 复杂度与稳定性对比

> 注：由于所有函数均以纯函数形式返回新数组，复制数组会占用 `O(n)` 空间；表中“原地辅助空间”指算法核心逻辑本身的额外空间开销。

| 算法 | 最好时间 | 平均时间 | 最坏时间 | 原地辅助空间 | 稳定性 |
| --- | --- | --- | --- | --- | --- |
| 冒泡排序 | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | 稳定 |
| 选择排序 | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` | 不稳定 |
| 插入排序 | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | 稳定 |
| 希尔排序 | `O(n log n)` | `O(n^1.3 ~ n²)` | `O(n²)` | `O(1)` | 不稳定 |
| 归并排序 | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | 稳定 |
| 快速排序 | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)` | 不稳定 |
| 堆排序 | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` | 不稳定 |
| 计数排序 | `O(n + k)` | `O(n + k)` | `O(n + k)` | `O(n + k)` | 稳定 |

## 使用方法

### 环境要求

- Node.js >= 18（已在 `package.json` 中配置 `"type": "module"`）

### 1. 作为模块导入

每个文件同时提供**具名导出**与**默认导出**：

```js
import { quickSort } from './quickSort.js';
import mergeSort from './mergeSort.js';

const nums = [38, 27, 43, 3, 9, 82, 10];
console.log(quickSort(nums)); // [3, 9, 10, 27, 38, 43, 82]
console.log(mergeSort(nums)); // [3, 9, 10, 27, 38, 43, 82]
console.log(nums);            // [38, 27, 43, 3, 9, 82, 10]（原数组保持不变）
```

### 2. 直接运行单个算法示例

```bash
node bubbleSort.js
node selectionSort.js
node insertionSort.js
node shellSort.js
node mergeSort.js
node quickSort.js
node heapSort.js
node countingSort.js
```

或使用 `npm run`：

```bash
npm run example:quick
```
