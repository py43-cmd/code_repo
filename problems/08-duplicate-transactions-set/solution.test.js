const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateUniqueTotal } = require('./solution');

test('counts each transaction ID once', () => {
  const transactions = [
    { id: 101, amount: 500 },
    { id: 102, amount: 300 },
    { id: 101, amount: 500 },
    { id: 103, amount: 200 }
  ];

  assert.equal(calculateUniqueTotal(transactions), 1000);
});

test('returns zero for an empty list', () => {
  assert.equal(calculateUniqueTotal([]), 0);
});
