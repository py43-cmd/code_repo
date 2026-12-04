const test = require('node:test');
const assert = require('node:assert/strict');
const { getHttpStatus } = require('./solution');

test('maps duplicate email to conflict', () => {
  assert.equal(getHttpStatus({ statusCode: 409 }), 409);
});

test('uses internal server error for unexpected errors', () => {
  assert.equal(getHttpStatus(new Error('Unexpected')), 500);
});
