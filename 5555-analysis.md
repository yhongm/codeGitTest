# `5555.js` 分析报告（斐波那契数列模块）

## 一、文件概览

| 项目 | 内容 |
| --- | --- |
| 源文件 | [`5555.js`](./5555.js)（78 行，含 JSDoc） |
| 配套测试 | [`5555.test.js`](./5555.test.js)（`node:test` + `node:assert/strict`） |
| 语言 / 运行时 | JavaScript ES Module（`package.json` 中 `"type": "module"`） |
| 外部依赖 | 仅 `node:url` 的 `pathToFileURL`（用于 CLI 自执行检测，无第三方依赖） |
| 导出 | 具名 `fibonacci`、`generateFibonacciSequence`、`MAX_SAFE_FIBONACCI_INDEX`；默认导出 `fibonacci` |
| 定位 | 独立工具模块，不属于 `sortingAlgorithms` 系列；已在 README「文件列表」下方单独说明 |

## 二、API 清单

### 2.1 `fibonacci(index): number`

| 维度 | 说明 |
| --- | --- |
| 功能 | 返回斐波那契数列中指定索引的数值（**索引从 0 开始**） |
| 入参校验 | `Number.isInteger` 失败 → `TypeError`；`index < 0` → `RangeError`；`index > MAX_SAFE_FIBONACCI_INDEX`（78）→ `RangeError` |
| 返回值 | `F(index)`，`F(0) = 0`、`F(1) = 1` |
| 时间复杂度 | `O(index)`（线性递推） |
| 空间复杂度 | `O(1)`（只维护 `previous` / `current` 两个变量） |

### 2.2 `generateFibonacciSequence(count): number[]`

| 维度 | 说明 |
| --- | --- |
| 功能 | 生成斐波那契数列的**前 `count` 项**（含 `F(0)`） |
| 入参校验 | 非整数 → `TypeError`；`count < 0` → `RangeError`；`count > MAX_SAFE_FIBONACCI_INDEX + 1`（79）→ `RangeError` |
| 返回值 | `number[]`，例如 `generateFibonacciSequence(10)` → `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]` |
| 时间复杂度 | `O(count)`（一次递推内生成全部项） |
| 空间复杂度 | `O(count)`（返回数组本身） |

## 三、算法原理与正确性

两个函数共用同一套迭代递推：

```js
[previous, current] = [current, previous + current];
```

**循环不变式**：第 `i` 次迭代开始时，`previous = F(i)`、`current = F(i + 1)`。

- 初始：`previous = 0 = F(0)`、`current = 1 = F(1)`，不变式成立。
- 递推：由斐波那契定义 `F(i + 2) = F(i) + F(i + 1)`，更新后 `previous = F(i + 1)`、`current = F(i + 2)`，不变式保持。
- 终止：`fibonacci` 迭代 `index` 次后 `previous = F(index)`，直接返回；`generateFibonacciSequence` 先 `push(previous)` 再递推，因此第 `i` 次迭代推入的是 `F(i)`，`count` 次迭代恰好得到前 `count` 项。

### 上限常量 `MAX_SAFE_FIBONACCI_INDEX = 78` 的依据（已对外导出）

| 索引 | 数值 | 与 `Number.MAX_SAFE_INTEGER`（9007199254740991）的关系 |
| --- | --- | --- |
| 78 | `8944394323791464` | ≤ 安全上限 ✅ 精确表示 |
| 79 | `14472334024676221` | > 安全上限 ⚠️ 超出后会丢精度 |

因此单个数值的最大安全索引取 **78**，而序列长度上限取 `78 + 1 = 79` 项，两者语义自洽。

该常量现已被 `export const MAX_SAFE_FIBONACCI_INDEX = 78;` 导出，调用方可直接复用边界值，无需硬编码 `78`。

### 流程图

```mermaid
flowchart TD
    A([开始]) --> B{"index 是整数？"}
    B -- 否 --> E1["抛出 TypeError"] --> Z([结束])
    B -- 是 --> C{"index ≥ 0？"}
    C -- 否 --> E2["抛出 RangeError"] --> Z
    C -- 是 --> D{"index ≤ MAX_SAFE_FIBONACCI_INDEX（78）？"}
    D -- 否 --> E3["抛出 RangeError"] --> Z
    D -- 是 --> F["previous = 0；current = 1"]
    F --> G{"i < index？"}
    G -- 否 --> H["返回 previous"] --> Z
    G -- 是 --> I["previous, current = current, previous + current"] --> G
```

### `generateFibonacciSequence(count)` 流程图

```mermaid
flowchart TD
    A([开始]) --> B{"count 是整数？"}
    B -- 否 --> E1["抛出 TypeError"] --> Z([结束])
    B -- 是 --> C{"count ≥ 0？"}
    C -- 否 --> E2["抛出 RangeError"] --> Z
    C -- 是 --> D{"count ≤ MAX_SAFE_FIBONACCI_INDEX + 1（79）？"}
    D -- 否 --> E3["抛出 RangeError"] --> Z
    D -- 是 --> F["sequence = []；previous = 0；current = 1"]
    F --> G{"i < count？"}
    G -- 否 --> H["返回 sequence"] --> Z
    G -- 是 --> I["sequence.push(previous)"] --> J["previous, current = current, previous + current"] --> G
```

> 注意：流程图中 `push` 在**递推之前**，因此第 `i` 次迭代推入的是 `F(i)`，与 `fibonacci` 的循环次数语义一致（两者循环体都执行 `index` / `count` 次）。

### CLI 自执行

`5555.js` 与项目其余 8 个排序算法保持一致的自执行检测：

```js
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { ... }
```

直接 `node 5555.js` 或 `npm run example:fibonacci` 时输出前 10 项斐波那契数列：

```text
Fibonacci Sequence:
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

## 四、边界与异常行为

| 调用 | 行为 |
| --- | --- |
| `fibonacci(0)` | 返回 `0`（循环不执行） |
| `fibonacci(1)` / `fibonacci(2)` | 返回 `1` / `1` |
| `fibonacci(78)`（`MAX_SAFE_FIBONACCI_INDEX`） | 返回 `8944394323791464`（安全整数范围内的最大值项） |
| `fibonacci(-1)` | 抛 `RangeError` |
| `fibonacci(79)`（即 `MAX_SAFE_FIBONACCI_INDEX + 1`） | 抛 `RangeError` |
| `fibonacci(1.5)` / `fibonacci('3')` / `fibonacci(NaN)` | 抛 `TypeError` |
| `generateFibonacciSequence(0)` | 返回 `[]` |
| `generateFibonacciSequence(10)` | 返回 `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]` |
| `generateFibonacciSequence(79)`（`MAX_SAFE_FIBONACCI_INDEX + 1`） | 返回索引 `0..78` 的全部 79 项 |
| `generateFibonacciSequence(80)`（`MAX_SAFE_FIBONACCI_INDEX + 2`） | 抛 `RangeError` |
| `generateFibonacciSequence(-1)` | 抛 `RangeError` |
| `generateFibonacciSequence(1.5)` / `generateFibonacciSequence('5')` / `generateFibonacciSequence(NaN)` | 抛 `TypeError` |
| `generateFibonacciSequence(1)` | 返回 `[0]` |

## 五、精度注意事项（潜在坑）

`generateFibonacciSequence(79)` 在最后一次迭代中会**内部计算出 `F(79)`**（`14472334024676221`，超出安全整数范围，会被舍入），但该值只作为下一次迭代的 `current` 使用，**从未被 `push` 进结果数组**，因此返回数组的每一项都是精确值。若后续把 `current` 改为直接入数组、或改为倒序迭代，需要重新做精度评估。

## 六、测试覆盖对照（`5555.test.js`）

| 测试用例 | 覆盖点 | 结论 |
| --- | --- | --- |
| `fibonacci calculates values by zero-based index` | 索引 0–10 的取值、`fibonacci(78)` 边界值、默认导出与具名导出同一性 | ✅ 覆盖充分 |
| `generateFibonacciSequence returns the requested number of terms` | `count = 0`（空数组）、`count = 1`、`count = 10` | ✅ |
| `generateFibonacciSequence supports the maximum safe length`（新增） | `count = 79` 最大合法长度、首项 `0`、次项 `1`、末项 `8944394323791464`、全部项 `Number.isSafeInteger` | ✅ 补齐最大长度盲区 |
| `fibonacci returns the first sequence values`（新增） | `fibonacci(0)`、`fibonacci(1)`、`fibonacci(2)` | ✅ |
| `fibonacci rejects invalid indexes` | `-1`、`MAX_SAFE_FIBONACCI_INDEX + 1` → `RangeError`；`1.5` / `'3'` / `NaN` → `TypeError` | ✅ 异常分支全覆盖 |
| `generateFibonacciSequence rejects invalid lengths` | `-1`、`MAX_SAFE_FIBONACCI_INDEX + 2` → `RangeError`；`1.5` / `'5'` / `NaN` → `TypeError` | ✅ |

**已补齐的覆盖盲区**：`count = 79`、`count = 1`、`fibonacci(0..2)`、非数字类型入参（字符串 / `NaN`）、`fibonacci` 的字符串与 `NaN` 入参。当前除「数值类型下的全索引枚举」外，主要分支均已覆盖。

> 测试中的边界值已全部改用导出的 `MAX_SAFE_FIBONACCI_INDEX` 推导（`+1` / `+2`），不再硬编码 `78` / `79` / `80`，常量调整时无需同步改测试。

## 七、问题与改进建议（按优先级）

| 优先级 | 建议 | 说明 | 状态 |
| --- | --- | --- | --- |
| 中 | `fibonacci` 改为**快速倍增算法** | 当前单点查询为 `O(n)`，快速倍增可降到 `O(log n)`；批量调用 `fibonacci(0..n)` 时整体从 `O(n²)` 降到 `O(n log n)` | ⏳ 待定（会改变实现结构，需评估可读性） |
| 中 | 补充 `count = 79` 与 `count = 1` 的测试用例 | 当前最长合法长度未被断言覆盖 | ✅ 已完成 |
| 低 | 文件名改为 `fibonacci.js` | `5555.js` 无法自解释；本报告与测试文件名同步迁移即可 | ⏳ 未改（涉及历史文件重命名，保留原文件名以免破坏引用） |
| 低 | `package.json` 增加 `example:fibonacci` 脚本 | 其余 8 个排序算法均有 `example:*` 脚本，本模块缺失 | ✅ 已完成 |
| 低 | README 收录该模块 | 原「文件列表」只列 8 种排序算法，未提及本文件 | ✅ 已完成 |
| 低 | 抽取共用的入参校验辅助函数 | 两处校验逻辑重复，抽取后可避免后续修改不同步（当前行为一致，无缺陷） | ⏳ 未改（当前两处校验语义不同，抽取收益有限） |
| 提示 | 导出 `MAX_SAFE_FIBONACCI_INDEX` | 常量目前不可被外部复用，调用方无法得知边界 | ✅ 已完成 |

## 八、与项目既有风格的一致性

| 对比项 | 项目主流写法（`bubbleSort.js` 等） | 本文件 | 结论 |
| --- | --- | --- | --- |
| 模块形态 | ESM，`export function` + `export default` | 相同 | ✅ 一致 |
| CLI 自执行 | `import.meta.url === pathToFileURL(process.argv[1]).href` | 相同 | ✅ 一致 |
| 入参异常 | 非数组 → `TypeError` | 非整数 → `TypeError`；越界 → `RangeError` | ✅ 更精确，语义合理 |
| 纯函数特性 | 不修改入参 | 无入参集合，纯函数 | ✅ 一致 |
| 文档风格 | JSDoc + 复杂度注释 | 已补齐 `@complexity` 复杂度标注与 `@throws` 异常说明 | ✅ 一致 |

## 九、本次分析已落地的改动

| 文件 | 改动 |
| --- | --- |
| `5555.js` | 导出 `MAX_SAFE_FIBONACCI_INDEX`；为两个函数补齐 `@throws` 与 `@complexity` JSDoc 标注（实现逻辑未改动） |
| `5555.test.js` | 新增 `generateFibonacciSequence supports the maximum safe length`、`fibonacci returns the first sequence values` 两个用例；补充 `count = 1`、`fibonacci`/`generateFibonacciSequence` 的字符串与 `NaN` 入参断言；边界值改用 `MAX_SAFE_FIBONACCI_INDEX` 推导 |
| `package.json` | 新增脚本 `example:fibonacci` → `node 5555.js` |
| `README.md` | 文件列表处补充 `5555.js` 模块说明，并在「相关文档」中收录本报告 |
| `5555-analysis.md` | 新增本报告（API、原理与不变式、流程图、边界异常、精度分析、测试覆盖对照、改进建议） |

## 十、结论

`5555.js` 实现正确、边界明确、异常语义清晰，配套测试覆盖了主要分支，**未发现逻辑缺陷**。本轮分析已顺带完成低风险的工程一致性改进（导出边界常量、补齐测试盲区、增加 npm script、README 收录、JSDoc 复杂度标注）。剩余可选优化集中在两点：

1. `fibonacci` 的单点查询复杂度（`O(n)` → 快速倍增 `O(log n)`），属于实现结构变更，需权衡可读性后再定；
2. 文件名 `5555.js` → `fibonacci.js` 的重命名（会牵动测试文件与文档链接）。

---

相关文档：[项目说明](./README.md) · [冒泡排序流程图](./bubbleSort-flowchart.md) · [排序算法流程图合集](./sortingAlgorithms-flowcharts.md) · [快速排序时序图](./quickSort-sequence-diagram.md)
