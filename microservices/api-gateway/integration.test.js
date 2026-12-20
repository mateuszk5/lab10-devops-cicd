const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createServer: createUsers } = require('../users-service/server');
const { createServer: createOrders } = require('../orders-service/server');
const { createServer: createGateway } = require('./server');

test('API Gateway aggregates users-service and orders-service', async () => {
  const usersSrv = createUsers();
  const ordersSrv = createOrders();
  await new Promise((r) => usersSrv.listen(0, r));
  await new Promise((r) => ordersSrv.listen(0, r));

  const gatewaySrv = createGateway({
    usersUrl: `http://127.0.0.1:${usersSrv.address().port}`,
    ordersUrl: `http://127.0.0.1:${ordersSrv.address().port}`
  });
  await new Promise((r) => gatewaySrv.listen(0, r));

  try {
    const res = await new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${gatewaySrv.address().port}/api/overview`, (r) => {
        let body = '';
        r.on('data', (c) => (body += c));
        r.on('end', () => resolve({ status: r.statusCode, data: JSON.parse(body) }));
      }).on('error', reject);
    });
    assert.equal(res.status, 200);
    assert.equal(res.data.gateway, 'api-gateway');
    assert.equal(res.data.users.length, 2);
    assert.equal(res.data.orders.length, 2);
  } finally {
    gatewaySrv.close();
    usersSrv.close();
    ordersSrv.close();
  }
});
