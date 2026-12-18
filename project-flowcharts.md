# 项目流程图总览（工具模块与教学辅助）

本文档补齐仓库中**尚未被现有流程图文档覆盖**的模块：

- [`888999/78888.js`](./888999/78888.js)：LEI 有界缓存（`LeiCache` / `createLeiCache`）与二维液体流动模拟（`simulateLiquidFlow`）。
- [`bubbleSort-trace.js`](./bubbleSort-trace.js)：冒泡排序逐轮追踪器（`traceBubbleSort` / `formatTrace`）。

已有文档不在此重复：[8 种排序算法流程图](./sortingAlgorithms-flowcharts.md)、[冒泡排序详细流程图](./bubbleSort-flowchart.md)、[快速排序时序图](./quickSort-sequence-diagram.md)、[5555.js 斐波那契分析](./5555-analysis.md)。

---

## 一、项目模块调用总览

```mermaid
flowchart TD
    Start([调用方]) --> SortEntry{"进入排序算法入口"}
    SortEntry -- 冒泡排序 --> Bubble["bubbleSort.js"]
    SortEntry -- 追踪器 --> Trace["bubbleSort-trace.js"]
    Bubble --> TraceCheck["bubbleSort-trace.js 与 bubbleSort() 结果一致性校验"]
    Start --> Other["其余 7 种排序算法"]
    Other --> Selection["selectionSort.js"]
    Other --> Insertion["insertionSort.js"]
    Other --> Shell["shellSort.js"]
    Other --> Merge["mergeSort.js"]
    Other --> Quick["quickSort.js"]
    Other --> Heap["heapSort.js"]
    Other --> Counting["countingSort.js"]

    Start --> Fib["5555.js：fibonacci / generateFibonacciSequence"]
    Start --> Cache["888999/78888.js：LeiCache / createLeiCache"]
    Start --> Flow["888999/78888.js：simulateLiquidFlow"]

    Bubble --> Shared["统一约定：校验入参 → 复制数组 → 排序 → 返回新数组"]
    Selection --> Shared
    Insertion --> Shared
    Shell --> Shared
    Merge --> Shared
    Quick --> Shared
    Heap --> Shared
    Counting --> Shared
```

### CLI 自执行入口（所有可执行文件共用）

```mermaid
flowchart LR
    A["node xxx.js"] --> B{"process.argv[1] 存在？"}
    B -- 否 --> Z([结束])
    B -- 是 --> C{"import.meta.url === pathToFileURL(process.argv[1]).href？"}
    C -- 否 --> Z
    C -- 是 --> D["执行示例代码并打印结果"]
    D --> Z
```

---

## 二、LEI 有界缓存（`888999/78888.js`）

### 2.1 构造与校验：`new LeiCache(capacity, onEvict)`

```mermaid
flowchart TD
    A(["开始：new LeiCache(capacity, onEvict)"]) --> B{"capacity 是正整数？"}
    B -- 否 --> E1["抛出 RangeError：capacity must be a positive integer"] --> Z([结束])
    B -- 是 --> C{"onEvict 为 undefined 或是函数？"}
    C -- 否 --> E2["抛出 TypeError：onEvict must be a function"] --> Z
    C -- 是 --> D["保存 #capacity 与 #onEvict"]
    D --> E["#entries = new Map（按插入顺序保存键）"]
    E --> Z
```

### 2.2 核心写入逻辑：`set(key, value)`

> LEI（Least Recently Inserted）策略：**读取命中不改变顺序**；只有「重新写入已存在的键」或「新写入」才把它变成最近插入的键；容量满时淘汰**最早插入**的键。

```mermaid
flowchart TD
    A(["set(key, value)"]) --> B{"#entries 中已存在 key？"}
    B -- 是 --> C["#entries.delete(key)：把该键挪到「最近插入」位置"]
    C --> F
    B -- 否 --> D{"#entries.size ≥ #capacity？"}
    D -- 否 --> F["#entries.set(key, value)"]
    D -- 是 --> E["取最旧插入的键 oldestKey = #entries.keys().next().value"]
    E --> E2["读取 oldestValue 并 #entries.delete(oldestKey)"]
    E2 --> E3["调用 #onEvict(oldestValue, oldestKey, this)（可选回调）"]
    E3 --> F
    F --> G(["返回 this，支持链式调用"]) --> Z([结束])
```

### 2.3 读取与其他操作

```mermaid
flowchart TD
    A(["get(key)"]) --> B["返回 #entries.get(key)"]
    B --> C["注意：命中读取不改变插入顺序（与 LRU 的关键区别）"]
    C --> Z([结束])

    D(["has(key)"]) --> E["返回 #entries.has(key)"] --> Z
    F(["delete(key)"]) --> G["返回 #entries.delete(key) 的布尔结果"] --> Z
    H(["clear()"]) --> I["#entries.clear() 清空全部条目"] --> Z
    J(["keys / values / entries"]) --> K["展开为新数组返回（快照语义）"] --> Z
    L(["forEach(callback, thisArg)"]) --> M["透传给 #entries.forEach"] --> Z
    N(["createLeiCache(capacity, onEvict)"]) --> O["返回 new LeiCache(capacity, onEvict)"] --> Z
```

### 2.4 LEI 与 LRU 的行为差异（对照）

```mermaid
flowchart TD
    A(["读取一个已存在的键"]) --> B{"策略"}
    B -- LEI --> C["顺序不变：键仍保留在原插入位置"]
    B -- LRU --> D["顺序改变：键被移动到「最近使用」位置"]
    C --> E["容量满时，被淘汰的是最早插入的键"]
    D --> F["容量满时，被淘汰的是最久未使用的键"]
```

---

## 三、二维液体流动模拟（`simulateLiquidFlow`）

### 3.1 参数校验与初始化

```mermaid
flowchart TD
    A(["开始：simulateLiquidFlow(terrain, options)"]) --> B{"options 是非数组对象？"}
    B -- 否 --> E1["抛出 TypeError：Options must be an object"] --> Z([结束])
    B -- 是 --> C["取默认值：iterations=100、flowRate=0.5、rainfall=0、recordHistory=true"]
    C --> D{"iterations 是非负整数？"}
    D -- 否 --> E2["抛出 RangeError"] --> Z
    D -- 是 --> E{"flowRate / rainfall 是非负有限数？"}
    E -- 否 --> E3["抛出 RangeError / TypeError"] --> Z
    E -- 是 --> F{"recordHistory 是布尔值？"}
    F -- 否 --> E4["抛出 TypeError：recordHistory must be a boolean"] --> Z
    F -- 是 --> G["validateTerrain：非空矩形网格，逐格校验为有限数"]
    G --> H["createInitialWater：按 undefined / 数字 / 二维数组生成初始水深矩阵"]
    H --> I["buildEdges：按右邻、下邻建立格子之间的边集合"]
    I --> J{"recordHistory？"}
    J -- 是 --> K["frames.push(createFrame(0))：记录初始帧"]
    J -- 否 --> L
    K --> L["进入时间步循环"] --> Z
```

### 3.2 单个时间步（降雨 → 计算流量 → 限流 → 更新）

```mermaid
flowchart TD
    A["时间步开始：step = 1 … iterations"] --> B["降雨：所有格子 water[row][col] += rainfall"]
    B --> C["清空 transfers 与 outgoing 数组"]
    C --> D["遍历每条边 [first, second]"]
    D --> E["计算两端地表高度 surface = terrain + water"]
    E --> F{"second 的地表更高？"}
    F -- 是 --> G["from = second，to = first"]
    F -- 否 --> H["from = first，to = second"]
    G --> I["difference = sourceSurface - targetSurface"]
    H --> I
    I --> J{"difference ≤ EPSILON 或 flowRate = 0？"}
    J -- 是 --> D
    J -- 否 --> K["amount = flowRate × difference；outgoing[from] += amount；记录 transfer"]
    K --> D
    D --> L["按比例限流：若 outgoing[from] > 可用水量，则 amount ×= available / outgoing"]
    L --> M["汇总 depthChange：源格减 amount，目标格加 amount"]
    M --> N["统一更新：water = max(0, water + depthChange)，近 0 归零"]
    N --> O{"recordHistory？"}
    O -- 是 --> P["frames.push(createFrame(step))"] --> Q
    O -- 否 --> Q{"step ≤ iterations？"}
    P --> Q
    Q -- 是 --> A
    Q -- 否 --> R["统计 totalWater（对所有水深求和）"]
    R --> S(["返回 { terrain, water, frames, totalWater }"]) --> Z([结束])
```

> 关键点：所有格子的流量都基于**当前时间步的同一份水深快照**计算，再统一写回，因此结果与格子的遍历顺序无关；同时步内统一限流，保证水深不会出现负数。

### 3.3 地形与初始水的分支校验

```mermaid
flowchart TD
    A(["validateTerrain(terrain)"]) --> B{"是数组且长度 > 0？"}
    B -- 否 --> E1["TypeError：Terrain must be a non-empty array"] --> Z([结束])
    B -- 是 --> C{"terrain[0] 是非空数组？"}
    C -- 否 --> E2["TypeError：Terrain rows must be non-empty arrays"] --> Z
    C -- 是 --> D["width = terrain[0].length"]
    D --> E["逐行校验：必须是数组且长度等于 width"]
    E --> F{"存在非有限数值？"}
    F -- 是 --> E3["TypeError：Terrain value at [r][c]"] --> Z
    F -- 否 --> G(["返回地形副本 terrainCopy"]) --> Z

    H(["createInitialWater(initialWater)"]) --> I{"initialWater 为 undefined？"}
    I -- 是 --> J["生成全 0 水深矩阵"] --> Z
    I -- 否 --> K{"是数字？"}
    K -- 是 --> L{"为有限数且 ≥ 0？"}
    L -- 否 --> M["RangeError / TypeError"] --> Z
    L -- 是 --> N["生成每格相同水深"] --> Z
    K -- 否 --> O{"是二维数组且维度匹配？"}
    O -- 否 --> P["TypeError：initialWater must match the terrain dimensions"] --> Z
    O -- 是 --> Q["逐格校验非负有限数"] --> Z
```

---

## 四、冒泡排序逐轮追踪器（`bubbleSort-trace.js`）

### 4.1 `traceBubbleSort(arr)`

```mermaid
flowchart TD
    A(["traceBubbleSort(arr)"]) --> B{"arr 是数组？"}
    B -- 否 --> E1["抛出 TypeError：Input must be an array"] --> Z([结束])
    B -- 是 --> C["original = [...arr]；result = [...arr]；n = result.length；rounds = []"]
    C --> D["i = 0"]
    D --> E{"i < n - 1？"}
    E -- 否 --> R(["返回 { original, result, rounds }"]) --> Z
    E -- 是 --> F["swapped = false；comparisons = []"]
    F --> G["j = 0"]
    G --> H{"j < n - 1 - i？"}
    H -- 否 --> N["rounds.push({ i, comparisons, swapped, state: [...result] })"]
    N --> O{"本轮发生过交换？"}
    O -- 否 --> P["break：数组已有序，提前结束"] --> R
    O -- 是 --> Q["i = i + 1"] --> D
    H -- 是 --> I["读取 left = result[j]、right = result[j + 1]；didSwap = left > right"]
    I --> J{"didSwap？"}
    J -- 否 --> L["记录比较快照 state"]
    J -- 是 --> K["交换 result[j] 与 result[j + 1]；swapped = true"]
    K --> L["comparisons.push({ j, left, right, didSwap, state: [...result] })"]
    L --> M["j = j + 1"] --> G
```

### 4.2 `formatTrace(trace)` 文本化输出

```mermaid
flowchart TD
    A(["formatTrace(trace)"]) --> B["解构 { original, result, rounds }"]
    B --> C["追加首行：原始数组：original.join(', ')"]
    C --> D["遍历 rounds 中的每一轮"]
    D --> E["追加轮次标题：第 i 轮（比较区间 j = 0…lastJ）"]
    E --> F["遍历该轮 comparisons"]
    F --> G{"didSwap？"}
    G -- 否 --> H["追加「不交换」及该步 state"]
    G -- 是 --> I["追加「交换」及该步 state"]
    H --> J["处理下一条比较"]
    I --> J
    J --> F
    F --> K{"本轮 swapped？"}
    K -- 否 --> L["追加「本轮无交换 → 数组已有序，break 提前结束」"]
    K -- 是 --> M["追加「本轮结束 → state（末尾 i+1 个元素已就位）」"]
    L --> N{"还有下一轮？"}
    M --> N
    N -- 是 --> D
    N -- 否 --> O["追加末行：排序结果：result.join(', ')"]
    O --> P(["lines.join('\n') 返回文本"]) --> Z([结束])
```

### 4.3 追踪器与主实现的一致性校验（CLI 路径）

```mermaid
flowchart TD
    A(["node bubbleSort-trace.js [数据]"]) --> B["解析命令行参数：逗号分隔 → Number → 过滤 NaN"]
    B --> C{"提供了参数？"}
    C -- 否 --> D["使用默认样例 [64, 34, 25, 12, 22, 11, 90]"]
    C -- 是 --> E["使用解析得到的数字数组"]
    D --> F["打印 formatTrace(traceBubbleSort(sample))"]
    E --> F
    F --> G["调用 bubbleSort(sample) 得到 expected"]
    G --> H["调用 traceBubbleSort(sample).result 得到 actual"]
    H --> I{"长度相同且逐项相等？"}
    I -- 是 --> J["输出「与 bubbleSort() 结果一致：true」"]
    I -- 否 --> K["输出「与 bubbleSort() 结果一致：false」"]
```

---

## 五、斐波那契模块（`5555.js`，速查）

> 完整分析见 [`5555-analysis.md`](./5555-analysis.md)，此处仅给出与文档配套的流程图要点。

```mermaid
flowchart TD
    A(["fibonacci(index)"]) --> B{"index 是整数？"}
    B -- 否 --> E1["TypeError：Fibonacci index must be an integer"] --> Z([结束])
    B -- 是 --> C{"0 ≤ index ≤ 78？"}
    C -- 否 --> E2["RangeError：越界（< 0 或 > 78）"] --> Z
    C -- 是 --> F["previous = 0；current = 1"]
    F --> G{"i < index？"}
    G -- 否 --> H(["返回 previous"]) --> Z
    G -- 是 --> I["previous, current = current, previous + current"] --> G
```

#### `generateFibonacciSequence(count)`

```mermaid
flowchart TD
    A(["generateFibonacciSequence(count)"]) --> B{"count 是整数？"}
    B -- 否 --> E1["TypeError：Fibonacci sequence length must be an integer"] --> Z([结束])
    B -- 是 --> C{"count ≥ 0？"}
    C -- 否 --> E2["RangeError：length must be ≥ 0"] --> Z
    C -- 是 --> D{"count ≤ 79（78 + 1）？"}
    D -- 否 --> E3["RangeError：length must be ≤ 79"] --> Z
    D -- 是 --> F["sequence = []；previous = 0；current = 1"]
    F --> G{"i < count？"}
    G -- 否 --> H(["返回 sequence"]) --> Z
    G -- 是 --> I["sequence.push(previous)"] --> J["previous, current = current, previous + current"] --> G
```

> 上限来源：`MAX_SAFE_FIBONACCI_INDEX = 78`。`F(78) = 8944394323791464` 仍在 `Number.MAX_SAFE_INTEGER`（9007199254740991）之内，`F(79) = 14472334024676221` 已超出，故单个数值最大安全索引为 78，序列长度上限为 79。

---

## 六、源码对照速查表

| 流程图节点 | 源码位置 | 说明 |
| --- | --- | --- |
| `LeiCache` 构造校验 | `888999/78888.js` L21–L31 | `capacity` 正整数、`onEvict` 为函数 |
| `set` 淘汰分支 | `888999/78888.js` L57–L70 | LEI：已存在键先删除再写入；满容量淘汰最旧键 |
| `get` 不改顺序 | `888999/78888.js` L48–L50 | 与 LRU 的关键差异 |
| `simulateLiquidFlow` 参数校验 | `888999/78888.js` L210–L233 | `iterations` / `flowRate` / `rainfall` / `recordHistory` |
| `validateTerrain` | `888999/78888.js` L112–L136 | 矩形网格 + 有限数校验 |
| `createInitialWater` | `888999/78888.js` L138–L168 | `undefined` / 数字 / 二维数组三种分支 |
| `buildEdges` | `888999/78888.js` L170–L187 | 右邻边 + 下邻边 |
| 时间步主体 | `888999/78888.js` L259–L331 | 降雨 → 流量计算 → 限流 → 统一更新 |
| `traceBubbleSort` | `bubbleSort-trace.js` L26–L61 | 逐轮逐次记录比较/交换状态 |
| `formatTrace` | `bubbleSort-trace.js` L70–L104 | 把追踪结果格式化为可读文本 |
| `fibonacci` | `5555.js` L20–L39 | 迭代法求单项，索引上限 78 |
| `generateFibonacciSequence` | `5555.js` L50–L71 | 生成前 count 项，长度上限 79 |
| `MAX_SAFE_FIBONACCI_INDEX` | `5555.js` L9 | 精度安全上限常量 78 |

---

## 七、其他文件说明（无需流程图）

| 文件 | 说明 |
| --- | --- |
| `deno/new.js` | 仅含 `var a = 123` 与 `function c()` 的草稿占位文件，无控制流程。 |
| `Uuiii` | 占位文本文件（内容 `vvvv`），标识用。 |
| `888999/78888.js`（CLI 入口） | `node 888999/78888.js` 时打印缓存与流体模拟示例，流程与上文 API 图一致。 |
