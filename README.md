# JavaScript 常用排序算法集合

本项目使用 **ES Module** 实现了 8 种经典常用排序算法，每个算法独立为一个 `.js` 文件。所有实现均为**纯函数**（不修改原数组，返回升序排列的新数组），并附带复杂度说明与独立运行示例。

> 💡 重点推荐：冒泡排序的完整可视化说明见 [冒泡排序流程图](./bubbleSort-flowchart.md)（含 Mermaid 流程图、分层结构图、逐轮执行示例、边界行为、源码对照与伪代码节点映射、源码行号索引、比较区间收缩示意、追踪器完整输出对照、10 项自查清单）；配套的逐轮追踪器见 [bubbleSort-trace.js](./bubbleSort-trace.js)（把流程图的每一次比较/交换都打印出来）；8 种算法的流程图合集见 [sortingAlgorithms-flowcharts.md](./sortingAlgorithms-flowcharts.md)。

## 文件列表

| 算法名称 | 文件 | 简述 |
| --- | --- | --- |
| 冒泡排序 | [bubbleSort.js](./bubbleSort.js) | 相邻元素两两比较交换，带提前终止优化 |
| 冒泡排序追踪器（辅助） | [bubbleSort-trace.js](./bubbleSort-trace.js) | 逐轮记录每一次「比较 / 交换」的中间状态，与流程图节点一一对应 |
| 冒泡排序流程图（文档） | [bubbleSort-flowchart.md](./bubbleSort-flowchart.md) | Mermaid 流程图 + 分层结构图 + 分支说明 + 逐轮执行示例 + 源码/伪代码节点对照 |
| 选择排序 | [selectionSort.js](./selectionSort.js) | 每轮选出未排序区间最小值放到前端 |
| 插入排序 | [insertionSort.js](./insertionSort.js) | 将元素插入到已排序区间的合适位置 |
| 希尔排序 | [shellSort.js](./shellSort.js) | 按缩小增量分组进行插入排序 |
| 归并排序 | [mergeSort.js](./mergeSort.js) | 分治递归拆分后合并有序子数组 |
| 快速排序 | [quickSort.js](./quickSort.js) | 三数取中分区 + 分治递归 |
| 堆排序 | [heapSort.js](./heapSort.js) | 构建大顶堆并依次提取堆顶最大值 |
| 计数排序 | [countingSort.js](./countingSort.js) | 非比较排序，利用计数与前缀和排序（支持负整数） |
| Kotlin 版排序算法 | [kt/README.md](./kt/README.md) | 8 种排序算法的 Kotlin / JVM 实现（独立 Gradle 模块，含 JUnit5 测试） |

> 仓库中另有一个独立工具模块：[`5555.js`](./5555.js)（斐波那契数列，`fibonacci` / `generateFibonacciSequence`），不属于排序算法系列，其详细分析见 [5555-analysis.md](./5555-analysis.md)。
>
> 另有一个教学辅助脚本：[`bubbleSort-trace.js`](./bubbleSort-trace.js)（冒泡排序逐轮追踪器，导出 `traceBubbleSort` / `formatTrace`），它复刻 `bubbleSort.js` 的每一步并记录中间状态，用于对照流程图节点。

## 项目结构与实现约定

以下结论来自对当前仓库源码的实际分析：

```text
.
├── README.md                        # 项目总览、用法与文档索引
├── package.json                     # ESM 声明（"type": "module"）与 npm 脚本
├── bubbleSort.js                    # 冒泡排序（流程图逐节点对照的实现）
├── bubbleSort-trace.js              # 冒泡排序逐轮追踪器（教学辅助，记录中间状态）
├── bubbleSort-trace.test.js
├── bubbleSort-flowchart.md          # 冒泡排序流程图与逐轮执行说明
├── selectionSort.js / insertionSort.js / shellSort.js
├── mergeSort.js / quickSort.js / heapSort.js / countingSort.js
├── sortingAlgorithms.test.js        # 8 种算法的统一行为测试（node:test + node:assert/strict）
├── sortingAlgorithms.all.test.js    # 全部算法在同一组数据上的结果断言
├── sortingAlgorithms.edgeCases.test.js  # 全部算法的边界用例测试
├── sortingAlgorithms-flowcharts.md  # 8 种排序算法的流程图合集
├── quickSort-sequence-diagram.md    # 快速排序递归调用时序图
├── project-flowcharts.md             # 项目流程图总览（缓存/流体模拟/追踪器等模块）
├── 5555.js / 5555.test.js / 5555-analysis.md   # 独立的斐波那契工具模块（非排序算法）
└── kt/                              # Kotlin / JVM 版排序算法（独立 Gradle 模块）
    ├── build.gradle.kts / settings.gradle.kts
    ├── src/main/kotlin/sorting/    # 8 种排序算法的 Kotlin 实现 + Demo 入口
    └── src/test/kotlin/sorting/    # 对应的 JUnit5 单元测试
```

> Kotlin 版本的说明、目录结构与运行方式见 [kt/README.md](./kt/README.md)。

所有排序模块共享同一套编码约定：

1. **ES Module**：`package.json` 中声明 `"type": "module"`，统一使用 `import` / `export`；
2. **纯函数语义**：先校验入参、再复制数组，排序全程不修改调用方传入的原数组，返回新副本；
3. **一致的异常语义**：入参不是数组时统一抛出 `TypeError: Input must be an array`；
4. **双导出**：同时提供具名导出与默认导出（如 `export function bubbleSort` + `export default`）；
5. **可直接运行**：文件末尾用 `import.meta.url === pathToFileURL(process.argv[1]).href` 判断是否被直接执行，直接 `node xxx.js` 即打印示例；
6. **配套测试**：测试基于 `node:test` + `node:assert/strict` 编写——`sortingAlgorithms.test.js`（单算法基本行为）、`sortingAlgorithms.all.test.js`（全部算法在同一组数据上的结果断言）、`sortingAlgorithms.edgeCases.test.js`（空数组 / 单元素 / 已排序 / 重复值等边界用例），通过 `npm test`（`node --test`）统一执行；
7. **npm 脚本**：`example:<算法名>` 与可执行文件一一对应（如 `npm run example:bubble`、`npm run example:bubble-trace`）；
8. **教学辅助**：`bubbleSort-trace.js` 与主实现共享同一套算法步骤，但额外记录每一次比较 / 交换的中间状态，用于与 `bubbleSort-flowchart.md` 的流程图节点逐条对照。

8 个排序算法的骨架完全一致——「校验 → 复制 → 排序 → 返回」——因此 8 份流程图的入口节点（校验 / 复制 / 返回）完全一致，差异只体现在中间的排序主体，这也是冒泡排序流程图能作为通用范本的原因。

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
node bubbleSort-trace.js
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

冒泡排序追踪器也可以直接运行，并支持传入自定义数据（英文逗号分隔）：

```bash
npm run example:bubble-trace
node bubbleSort-trace.js 5,4,3,2,1
```

输出示例：

```text
Bubble Sort Trace
原始数组：64, 34, 25, 12, 22, 11, 90
── 第 0 轮（比较区间 j = 0…5）──
  j=0: 64 > 34 → 交换 → [34, 64, 25, 12, 22, 11, 90]
  ...
排序结果：11, 12, 22, 25, 34, 64, 90
与 bubbleSort() 结果一致：true
```

## 相关文档

| 文档 | 说明 |
| --- | --- |
| [sortingAlgorithms-flowcharts.md](./sortingAlgorithms-flowcharts.md) | 8 种排序算法的 Mermaid 流程图合集 |
| [bubbleSort-flowchart.md](./bubbleSort-flowchart.md) | 冒泡排序流程图（共 14 节：流程图 + 分层结构图 + 分支说明 + 执行示例 + 边界行为 + 源码/伪代码节点对照 + 源码行号索引 + 区间收缩示意 + 追踪器输出对照 + 自查清单） |
| [bubbleSort-trace.js](./bubbleSort-trace.js) | 冒泡排序逐轮追踪器（记录每一轮、每一次比较与交换的中间状态） |
| [bubbleSort-trace.test.js](./bubbleSort-trace.test.js) | 追踪器单元测试（与 `bubbleSort()` 结果一致性、比较次数、边界行为校验） |
| [quickSort-sequence-diagram.md](./quickSort-sequence-diagram.md) | 快速排序调用与递归过程的时序图 |
| [5555-analysis.md](./5555-analysis.md) | `5555.js` 斐波那契模块分析（API、原理、边界、测试覆盖、改进建议） |
| [project-flowcharts.md](./project-flowcharts.md) | 项目流程图总览：LEI 有界缓存、二维液体流动模拟、冒泡排序追踪器、模块调用关系与 CLI 入口的 Mermaid 流程图 |
