const test = require('node:test');
const assert = require('node:assert/strict');
const { inspectTransactions } = require('./solution');

test('flags same ID with a different amount', () => {
  const transactions = [
    { id: 101, amount: 500 },
    { id: 101, amount: 500 },
    { id: 101, amount: 700 }
  ];

  assert.deepEqual(inspectTransactions(transactions), [
    { id: 101, previousAmount: 500, currentAmount: 700 }
  ]);
});

test('does not flag an identical duplicate', () => {
  assert.deepEqual(
    inspectTransactions([{ id: 1, amount: 50 }, { id: 1, amount: 50 }]),
    []
  );
});
