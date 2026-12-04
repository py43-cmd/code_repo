const test = require('node:test');
const assert = require('node:assert/strict');
const { verifyPassword } = require('./solution');

test('delegates verification to bcrypt compare', async () => {
  const calls = [];
  const bcrypt = {
    compare: async (plain, hash) => {
      calls.push([plain, hash]);
      return plain === 'correct-password' && hash === 'stored-hash';
    }
  };

  assert.equal(
    await verifyPassword('correct-password', 'stored-hash', bcrypt),
    true
  );
  assert.deepEqual(calls, [['correct-password', 'stored-hash']]);
});
