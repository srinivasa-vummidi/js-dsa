const test = require('node:test');
const assert = require('node:assert/strict');

const secondLargest = require('./secondLargest');

test('returns the second-largest value from an unsorted array', () => {
  assert.equal(secondLargest([12, 35, 1, 10, 34, 1]), 34);
});

test('works when the largest value is the first element', () => {
  assert.equal(secondLargest([50, 10, 40, 30]), 40);
});

test('works when the largest value is the last element', () => {
  assert.equal(secondLargest([10, 30, 20, 60]), 30);
});

test('supports arrays containing only negative numbers', () => {
  assert.equal(secondLargest([-5, -2, -10, -7]), -5);
});

test('returns the repeated value when the largest value occurs twice', () => {
  assert.equal(secondLargest([20, 50, 10, 50]), 50);
});

test('returns negative infinity when fewer than two elements exist', () => {
  assert.equal(secondLargest([]), -Infinity);
  assert.equal(secondLargest([42]), -Infinity);
});