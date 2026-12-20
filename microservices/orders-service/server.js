const http = require('node:http');
const PORT = process.env.PORT || 4002;

const orders = [
  { id: 101, userId: 1, item: 'Kubernetes Cluster', status: 'deployed' },
  { id: 102, userId: 2, item: 'CI/CD Runner', status: 'provisioned' }
];

function getOrders() {
  return orders;
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'UP', service: 'orders-service' }));
      return;
    }
    if (req.url === '/orders') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ service: 'orders-service', orders: getOrders() }));
      return;
    }
    res.writeHead(404);
    res.end('Not found');
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => console.log(`orders-service listening on ${PORT}`));
}

module.exports = { createServer, getOrders };
