import test from 'node:test';
import assert from 'node:assert/strict';

import { bubbleSort } from './bubbleSort.js';
import { traceBubbleSort, formatTrace } from './bubbleSort-trace.js';

const cases = [
  { name: 'an empty array', input: [] },
  { name: 'a single value', input: [7] },
  { name: 'an already sorted array', input: [1, 2, 3, 4] },
  { name: 'a reverse sorted array', input: [4, 3, 2, 1] },
  { name: 'duplicate and negative values', input: [3, -1, 3, 0, -1, 2] },
  { name: 'the sample in the flowchart', input: [64, 34, 25, 12, 22, 11, 90] },
];

test('traceBubbleSort produces the same result as bubbleSort', () => {
  for (const { name, input } of cases) {
    const expected = bubbleSort(input);
    const { result } = traceBubbleSort(input);

    assert.deepEqual(result, expected, `failed for ${name}`);
  }
});

test('traceBubbleSort does not mutate the input array', () => {
  const input = [64, 34, 25, 12, 22, 11, 90];
  const original = [...input];

  const { original: recorded } = traceBubbleSort(input);

  assert.deepEqual(input, original, 'should not mutate the input array');
  assert.deepEqual(recorded, original, 'should record the original snapshot');
});

test('traceBubbleSort rejects non-array input', () => {
  for (const invalidInput of [null, undefined, 'array', 42, {}]) {
    assert.throws(() => traceBubbleSort(invalidInput), TypeError);
  }
});

test('traceBubbleSort stops early when a round has no swap', () => {
  const { rounds } = traceBubbleSort([1, 2, 3, 4]);

  assert.equal(rounds.length, 1, 'already sorted array should need only one round');
  assert.equal(rounds[0].swapped, false, 'the first round must report no swap');
  assert.equal(rounds[0].comparisons.length, 3, 'n - 1 comparisons in the first round');
});

test('traceBubbleSort records every comparison of every round', () => {
  const input = [64, 34, 25, 12, 22, 11, 90];
  const { rounds } = traceBubbleSort(input);

  const totalComparisons = rounds.reduce(
    (sum, round) => sum + round.comparisons.length,
    0
  );

  assert.equal(totalComparisons, 21, 'n(n - 1) / 2 comparisons for n = 7');

  // 每轮比较次数依次为 6, 5, 4, 3, 2, 1
  assert.deepEqual(
    rounds.map((round) => round.comparisons.length),
    [6, 5, 4, 3, 2, 1]
  );

  // 每一对被比较的元素都必须满足 left >= right 之前的原始顺序检查
  for (const round of rounds) {
    for (const comparison of round.comparisons) {
      assert.equal(
        comparison.didSwap,
        comparison.left > comparison.right,
        'swap flag must match the comparison result'
      );
    }
  }
});

test('formatTrace renders the expected report', () => {
  const text = formatTrace(traceBubbleSort([3, 1, 2]));

  assert.match(text, /原始数组：3, 1, 2/);
  assert.match(text, /第 0 轮/);
  assert.match(text, /排序结果：1, 2, 3/);
});
