const test = require('node:test');
const assert = require('node:assert/strict');

const reverseInteger = require('./reverseInteger');

test('reverses a positive integer', () => {
  assert.equal(reverseInteger(12345), 54321);
});

test('reverses a negative integer and preserves its sign', () => {
  assert.equal(reverseInteger(-12345), -54321);
});

test('removes leading zeroes from the reversed result', () => {
  assert.equal(reverseInteger(1200), 21);
});

test('reverses zero', () => {
  assert.equal(reverseInteger(0), 0);
});

test('returns the same value for a single digit', () => {
  assert.equal(reverseInteger(7), 7);
  assert.equal(reverseInteger(-7), -7);
});
