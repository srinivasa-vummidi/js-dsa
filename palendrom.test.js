const test = require('node:test');
const assert = require('node:assert/strict');

const isPalindrome = require('./palendrom');

test('returns true for a single-digit number', () => {
  assert.equal(isPalindrome(7), true);
});

test('returns true for an even-length palindrome', () => {
  assert.equal(isPalindrome(1221), true);
});

test('returns true for an odd-length palindrome', () => {
  assert.equal(isPalindrome(12321), true);
});

test('returns false for a non-palindromic number', () => {
  assert.equal(isPalindrome(1234), false);
});

test('returns false for a negative number', () => {
  assert.equal(isPalindrome(-121), false);
});

test('returns true for zero', () => {
  assert.equal(isPalindrome(0), true);
});
