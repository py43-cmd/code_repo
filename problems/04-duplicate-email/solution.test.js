const test = require('node:test');
const assert = require('node:assert/strict');
const { registerUser } = require('./solution');

test('rejects an email that already exists', async () => {
  const User = {
    findOne: async () => ({ email: 'rahul@example.com' }),
    create: async () => { throw new Error('Should not create'); }
  };

  await assert.rejects(
    registerUser(User, { email: 'rahul@example.com' }),
    (error) => error.statusCode === 409
  );
});

test('creates a user when email is available', async () => {
  const expected = { email: 'new@example.com' };
  const User = {
    findOne: async () => null,
    create: async (data) => data
  };

  assert.deepEqual(
    await registerUser(User, expected),
    expected
  );
});
