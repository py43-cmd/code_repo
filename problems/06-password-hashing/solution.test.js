const test = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword } = require('./solution');

test('passes password and rounds to bcrypt hash', async () => {
  const bcrypt = {
    hash: async (password, rounds) => `hashed:${password}:${rounds}`
  };

  const result = await hashPassword('example-password', bcrypt, 12);
  assert.equal(result, 'hashed:example-password:12');
});
