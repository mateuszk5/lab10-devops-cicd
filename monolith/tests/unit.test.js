const test = require('node:test');
const assert = require('node:assert/strict');
const { formatInfo } = require('../src/server');

test('formatInfo returns expected metadata', () => {
  const info = formatInfo('test', '1.2.3');
  assert.equal(info.service, 'lab10-monolith');
  assert.equal(info.type, 'monolith');
  assert.equal(info.environment, 'test');
  assert.equal(info.version, '1.2.3');
  assert.ok(info.timestamp);
});
