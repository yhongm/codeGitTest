import { pathToFileURL } from 'node:url';

const MAX_SAFE_FIBONACCI_INDEX = 78;

/**
 * 计算斐波那契数列中指定索引的数值（索引从 0 开始）。
 *
 * @param {number} index 目标索引
 * @returns {number} 斐波那契数值
 */
export function fibonacci(index) {
  if (!Number.isInteger(index)) {
    throw new TypeError('Fibonacci index must be an integer');
  }
  if (index < 0) {
    throw new RangeError('Fibonacci index must be greater than or equal to 0');
  }
  if (index > MAX_SAFE_FIBONACCI_INDEX) {
    throw new RangeError(`Fibonacci index must be less than or equal to ${MAX_SAFE_FIBONACCI_INDEX}`);
  }

  let previous = 0;
  let current = 1;

  for (let i = 0; i < index; i++) {
    [previous, current] = [current, previous + current];
  }

  return previous;
}

/**
 * 生成斐波那契数列的前 count 项。
 *
 * @param {number} count 生成的项数
 * @returns {number[]} 斐波那契数列
 */
export function generateFibonacciSequence(count) {
  if (!Number.isInteger(count)) {
    throw new TypeError('Fibonacci sequence length must be an integer');
  }
  if (count < 0) {
    throw new RangeError('Fibonacci sequence length must be greater than or equal to 0');
  }
  if (count > MAX_SAFE_FIBONACCI_INDEX + 1) {
    throw new RangeError(`Fibonacci sequence length must be less than or equal to ${MAX_SAFE_FIBONACCI_INDEX + 1}`);
  }

  const sequence = [];
  let previous = 0;
  let current = 1;

  for (let i = 0; i < count; i++) {
    sequence.push(previous);
    [previous, current] = [current, previous + current];
  }

  return sequence;
}

export default fibonacci;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log('Fibonacci Sequence:');
  console.log(generateFibonacciSequence(10));
}
