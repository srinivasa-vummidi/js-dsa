const test = require('node:test');
const assert = require('node:assert/strict');

const removeDuplicates = require('./removeDuplicates');

test('removes duplicates and returns the number of unique values', () => {
  const nums = [1, 1, 2];

  const k = removeDuplicates(nums);

  assert.equal(k, 2);
  assert.deepEqual(nums.slice(0, k), [1, 2]);
});

test('keeps all unique values in sorted order', () => {
  const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];

  const k = removeDuplicates(nums);

  assert.equal(k, 5);
  assert.deepEqual(nums.slice(0, k), [0, 1, 2, 3, 4]);
});

test('handles an array without duplicates', () => {
  const nums = [-2, -1, 0, 4, 10];

  const k = removeDuplicates(nums);

  assert.equal(k, 5);
  assert.deepEqual(nums.slice(0, k), [-2, -1, 0, 4, 10]);
});

test('handles an array containing only repeated values', () => {
  const nums = [7, 7, 7, 7];

  const k = removeDuplicates(nums);

  assert.equal(k, 1);
  assert.deepEqual(nums.slice(0, k), [7]);
});

test('handles a single element', () => {
  const nums = [-100];

  const k = removeDuplicates(nums);

  assert.equal(k, 1);
  assert.deepEqual(nums.slice(0, k), [-100]);
});

test('returns zero for an empty array', () => {
  const nums = [];

  const k = removeDuplicates(nums);

  assert.equal(k, 0);
  assert.deepEqual(nums, []);
});
