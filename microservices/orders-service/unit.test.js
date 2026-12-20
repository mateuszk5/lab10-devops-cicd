const test = require('node:test');
const assert = require('node:assert/strict');
const { getOrders } = require('./server');

test('getOrders returns seeded orders', () => {
  const list = getOrders();
  assert.equal(list.length, 2);
  assert.equal(list[0].status, 'deployed');
});
