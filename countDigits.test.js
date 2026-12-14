const test = require('node:test');
const assert = require('node:assert/strict');

const countDigits = require('./countDigits');

test('counts zero as one digit', () => {
  assert.equal(countDigits(0), 1);
});

test('counts a single digit', () => {
  assert.equal(countDigits(7), 1);
});

test('counts multiple digits', () => {
  assert.equal(countDigits(12345), 5);
});

test('counts powers of ten correctly', () => {
  assert.equal(countDigits(1000), 4);
});

test('does not count the sign of a negative number', () => {
  assert.equal(countDigits(-987), 3);
});
