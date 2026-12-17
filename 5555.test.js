import test from 'node:test';
import assert from 'node:assert/strict';

import fibonacci, { fibonacci as namedFibonacci, generateFibonacciSequence } from './5555.js';

test('fibonacci calculates values by zero-based index', () => {
  const expected = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

  for (const [index, value] of expected.entries()) {
    assert.equal(fibonacci(index), value);
  }

  assert.equal(namedFibonacci, fibonacci);
  assert.equal(fibonacci(78), 8944394323791464);
});

test('generateFibonacciSequence returns the requested number of terms', () => {
  assert.deepEqual(generateFibonacciSequence(0), []);
  assert.deepEqual(generateFibonacciSequence(10), [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
});

test('fibonacci rejects invalid indexes', () => {
  assert.throws(() => fibonacci(-1), RangeError);
  assert.throws(() => fibonacci(79), RangeError);
  assert.throws(() => fibonacci(1.5), TypeError);
});

test('generateFibonacciSequence rejects invalid lengths', () => {
  assert.throws(() => generateFibonacciSequence(-1), RangeError);
  assert.throws(() => generateFibonacciSequence(80), RangeError);
  assert.throws(() => generateFibonacciSequence(1.5), TypeError);
});
