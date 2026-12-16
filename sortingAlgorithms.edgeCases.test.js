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

const comparisonAlgorithms = [
  ['bubbleSort', bubbleSort],
  ['heapSort', heapSort],
  ['insertionSort', insertionSort],
  ['mergeSort', mergeSort],
  ['quickSort', quickSort],
  ['selectionSort', selectionSort],
  ['shellSort', shellSort],
];

const fractionalCase = {
  name: 'fractional and negative values',
  input: [3.5, -1.25, 0, 2.75, -1.25, 8],
  expected: [-1.25, -1.25, 0, 2.75, 3.5, 8],
};

for (const [name, sort] of comparisonAlgorithms) {
  test(`${name} sorts fractional values in ascending order`, () => {
    const input = [...fractionalCase.input];
    const original = [...input];
    const result = sort(input);

    assert.deepEqual(result, fractionalCase.expected);
    assert.notStrictEqual(result, input);
    assert.deepEqual(input, original);
  });

  test(`${name} can sort a frozen input without mutating it`, () => {
    const input = Object.freeze([4, 1, 3, 2]);

    assert.deepEqual(sort(input), [1, 2, 3, 4]);
    assert.deepEqual(input, [4, 1, 3, 2]);
  });
}

test('countingSort supports negative integer values', () => {
  const input = [3, -2, 0, 3, -2, 1];

  assert.deepEqual(countingSort(input), [-2, -2, 0, 1, 3, 3]);
  assert.deepEqual(input, [3, -2, 0, 3, -2, 1]);
});
