const test = require('node:test');
const assert = require('node:assert/strict');
const { getUsers } = require('./server');

test('getUsers returns seeded users', () => {
  const list = getUsers();
  assert.equal(list.length, 2);
  assert.equal(list[0].role, 'DevOps Engineer');
});
