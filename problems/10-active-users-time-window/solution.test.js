const test = require('node:test');
const assert = require('node:assert/strict');
const { countActiveUsers } = require('./solution');

test('counts unique users inside the inclusive time window', () => {
  const activities = [
    { userId: 'u1', timestamp: 100 },
    { userId: 'u2', timestamp: 200 },
    { userId: 'u1', timestamp: 350 },
    { userId: 'u3', timestamp: 400 }
  ];

  assert.equal(countActiveUsers(activities, 500), 3);
});

test('ignores activities older than the window and future activities', () => {
  const activities = [
    { userId: 'old', timestamp: 100 },
    { userId: 'future', timestamp: 501 }
  ];

  assert.equal(countActiveUsers(activities, 500), 0);
});
