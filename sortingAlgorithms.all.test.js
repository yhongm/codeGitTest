import test from 'node:test';
import assert from 'node:assert/strict';

import { bubbleSort } from './bubbleSort.js';
import { countingSort } from './countingSort.js';
import { heapSort } from './heapSort.js';
import { insertionSort } from './insertionSort.js';
import { mergeSort } from './mergeSort.js';
import { quickSort } from './quickSort.js';
import { selectionSort } from './selectionSort.js';
import { shellSort } from './shellSort.js';

const algorithms = [
  ['bubbleSort', bubbleSort],
  ['countingSort', countingSort],
  ['heapSort', heapSort],
  ['insertionSort', insertionSort],
  ['mergeSort', mergeSort],
  ['quickSort', quickSort],
  ['selectionSort', selectionSort],
  ['shellSort', shellSort],
];

const comparisonAlgorithms = algorithms.filter(([name]) => name !== 'countingSort');

const commonCases = [
  { name: 'an empty array', input: [], expected: [] },
  { name: 'a single value', input: [7], expected: [7] },
  { name: 'an already sorted array', input: [1, 2, 3, 4], expected: [1, 2, 3, 4] },
  { name: 'a reverse sorted array', input: [4, 3, 2, 1], expected: [1, 2, 3, 4] },
  { name: 'duplicate and negative values', input: [3, -1, 3, 0, -1, 2], expected: [-1, -1, 0, 2, 3, 3] },
];

for (const [name, sort] of algorithms) {
  test(`${name} sorts all supported common cases`, () => {
    for (const { name: caseName, input, expected } of commonCases) {
      const original = [...input];
      const result = sort(input);

      assert.deepEqual(result, expected, `failed for ${caseName}`);
      assert.notStrictEqual(result, input, `${name} should return a new array`);
      assert.deepEqual(input, original, `${name} should not mutate the input`);
    }
  });

  test(`${name} rejects non-array input`, () => {
    for (const invalidInput of [null, undefined, 'array', 42, {}]) {
      assert.throws(() => sort(invalidInput), TypeError);
    }
  });

  test(`${name} matches the native numeric sort on a larger sample`, () => {
    const input = [12, -7, 3, 3, 0, 28, -14, 8, 5, 5, -2, 19];
    const expected = [...input].sort((a, b) => a - b);

    assert.deepEqual(sort(input), expected);
  });
}

for (const [name, sort] of comparisonAlgorithms) {
  test(`${name} sorts fractional values`, () => {
    const input = [3.5, -1.25, 0, 2.75, -1.25, 8];

    assert.deepEqual(sort(input), [-1.25, -1.25, 0, 2.75, 3.5, 8]);
  });

  test(`${name} can sort a frozen array`, () => {
    const input = Object.freeze([4, 1, 3, 2]);

    assert.deepEqual(sort(input), [1, 2, 3, 4]);
    assert.deepEqual(input, [4, 1, 3, 2]);
  });
}

test('countingSort supports negative integers and rejects fractional values', () => {
  assert.deepEqual(countingSort([3, -2, 0, 3, -2, 1]), [-2, -2, 0, 1, 3, 3]);
  assert.throws(() => countingSort([1, 2.5, 3]), TypeError);
});
