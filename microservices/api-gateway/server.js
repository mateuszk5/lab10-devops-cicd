const http = require('node:http');

const PORT = process.env.PORT || 4000;
const USERS_URL = process.env.USERS_URL || 'http://users-service:4001';
const ORDERS_URL = process.env.ORDERS_URL || 'http://orders-service:4002';

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (err) {
          reject(err);
        }
      });
    }).on('error', reject);
  });
}

function createServer(deps = { usersUrl: USERS_URL, ordersUrl: ORDERS_URL }) {
  return http.createServer(async (req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'UP', service: 'api-gateway' }));
      return;
    }

    if (req.url === '/api/overview') {
      try {
        const [usersData, ordersData] = await Promise.all([
          fetchJson(`${deps.usersUrl}/users`),
          fetchJson(`${deps.ordersUrl}/orders`)
        ]);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          gateway: 'api-gateway',
          users: usersData.users,
          orders: ordersData.orders
        }));
      } catch (err) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Upstream service unavailable', details: err.message }));
      }
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Lab10 Microservices API Gateway</h1><p>Endpoints: /health, /api/overview</p>');
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => console.log(`api-gateway listening on ${PORT}`));
}

module.exports = { createServer };
