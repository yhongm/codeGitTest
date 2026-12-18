import test from 'node:test';
import assert from 'node:assert/strict';

import fibonacci, {
  fibonacci as namedFibonacci,
  generateFibonacciSequence,
  MAX_SAFE_FIBONACCI_INDEX,
} from './5555.js';

test('fibonacci calculates values by zero-based index', () => {
  const expected = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

  for (const [index, value] of expected.entries()) {
    assert.equal(fibonacci(index), value);
  }

  assert.equal(namedFibonacci, fibonacci);
  assert.equal(fibonacci(MAX_SAFE_FIBONACCI_INDEX), 8944394323791464);
});

test('generateFibonacciSequence returns the requested number of terms', () => {
  assert.deepEqual(generateFibonacciSequence(0), []);
  assert.deepEqual(generateFibonacciSequence(1), [0]);
  assert.deepEqual(generateFibonacciSequence(10), [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
});

test('generateFibonacciSequence supports the maximum safe length', () => {
  const maxLength = MAX_SAFE_FIBONACCI_INDEX + 1;
  const sequence = generateFibonacciSequence(maxLength);

  assert.equal(sequence.length, maxLength);
  assert.equal(sequence[0], 0);
  assert.equal(sequence[1], 1);
  assert.equal(sequence.at(-1), 8944394323791464);
  // 每一项都必须落在安全整数范围内
  assert.ok(sequence.every((value) => Number.isSafeInteger(value)));
});

test('fibonacci returns the first sequence values', () => {
  assert.equal(fibonacci(0), 0);
  assert.equal(fibonacci(1), 1);
  assert.equal(fibonacci(2), 1);
});

test('fibonacci rejects invalid indexes', () => {
  assert.throws(() => fibonacci(-1), RangeError);
  assert.throws(() => fibonacci(MAX_SAFE_FIBONACCI_INDEX + 1), RangeError);
  assert.throws(() => fibonacci(1.5), TypeError);
  assert.throws(() => fibonacci('3'), TypeError);
  assert.throws(() => fibonacci(NaN), TypeError);
});

test('generateFibonacciSequence rejects invalid lengths', () => {
  assert.throws(() => generateFibonacciSequence(-1), RangeError);
  assert.throws(() => generateFibonacciSequence(MAX_SAFE_FIBONACCI_INDEX + 2), RangeError);
  assert.throws(() => generateFibonacciSequence(1.5), TypeError);
  assert.throws(() => generateFibonacciSequence('5'), TypeError);
  assert.throws(() => generateFibonacciSequence(NaN), TypeError);
});
