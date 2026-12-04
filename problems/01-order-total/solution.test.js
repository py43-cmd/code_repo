const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateTotal } = require('./solution');

test('calculates total for multiple items', () => {
  assert.equal(calculateTotal(500, 2), 1000);
});

test('calculates total for one item', () => {
  assert.equal(calculateTotal(300, 1), 300);
});
