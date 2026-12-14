const test = require('node:test');
const assert = require('node:assert/strict');

const removeElement = require('./removeElement');

test('removes every occurrence of the target value', () => {
  const nums = [3, 2, 2, 3];

  const k = removeElement(nums, 3);

  assert.equal(k, 2);
  assert.deepEqual(nums.slice(0, k), [2, 2]);
});

test('retains all non-target values in a valid prefix', () => {
  const nums = [0, 1, 2, 2, 3, 0, 4, 2];

  const k = removeElement(nums, 2);

  assert.equal(k, 5);
  assert.deepEqual(nums.slice(0, k).sort((a, b) => a - b), [0, 0, 1, 3, 4]);
});

test('leaves the array prefix unchanged when the target is absent', () => {
  const nums = [1, 2, 3, 4];

  const k = removeElement(nums, 5);

  assert.equal(k, 4);
  assert.deepEqual(nums.slice(0, k), [1, 2, 3, 4]);
});

test('removes all elements when every value matches the target', () => {
  const nums = [6, 6, 6];

  const k = removeElement(nums, 6);

  assert.equal(k, 0);
});

test('handles an empty array', () => {
  const nums = [];

  const k = removeElement(nums, 1);

  assert.equal(k, 0);
  assert.deepEqual(nums, []);
});

test('removes a target from a single-element array', () => {
  const nums = [9];

  const k = removeElement(nums, 9);

  assert.equal(k, 0);
});
