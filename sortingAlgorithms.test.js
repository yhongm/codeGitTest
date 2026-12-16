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

const cases = [
  { name: 'an empty array', input: [], expected: [] },
  { name: 'a single value', input: [7], expected: [7] },
  { name: 'an already sorted array', input: [1, 2, 3, 4], expected: [1, 2, 3, 4] },
  { name: 'a reverse sorted array', input: [4, 3, 2, 1], expected: [1, 2, 3, 4] },
  { name: 'duplicate and negative values', input: [3, -1, 3, 0, -1, 2], expected: [-1, -1, 0, 2, 3, 3] },
];

for (const [name, sort] of algorithms) {
  test(`${name} sorts numeric arrays in ascending order`, () => {
    for (const { name: caseName, input, expected } of cases) {
      const original = [...input];
      const result = sort(input);

      assert.deepEqual(result, expected, `failed for ${caseName}`);
      assert.notStrictEqual(result, input, 'should return a new array');
      assert.deepEqual(input, original, 'should not mutate the input array');
    }
  });

  test(`${name} rejects non-array input`, () => {
    for (const invalidInput of [null, undefined, 'array', 42, {}]) {
      assert.throws(() => sort(invalidInput), TypeError);
    }
  });
}

test('countingSort rejects non-integer values', () => {
  assert.throws(() => countingSort([1, 2.5, 3]), TypeError);
});


//*****//
