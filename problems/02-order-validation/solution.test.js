const test = require('node:test');
const assert = require('node:assert/strict');
const { validateOrder } = require('./solution');

test('accepts positive price and quantity', () => {
  assert.equal(validateOrder({ price: 500, quantity: 2 }), true);
});

test('rejects zero quantity', () => {
  assert.equal(validateOrder({ price: 500, quantity: 0 }), false);
});

test('rejects negative price', () => {
  assert.equal(validateOrder({ price: -1, quantity: 2 }), false);
});

test('rejects non-numeric input', () => {
  assert.equal(validateOrder({ price: '500', quantity: 2 }), false);
});
