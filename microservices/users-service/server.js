const http = require('node:http');
const PORT = process.env.PORT || 4001;

const users = [
  { id: 1, name: 'Anna Kowalska', role: 'DevOps Engineer' },
  { id: 2, name: 'Jan Nowak', role: 'SRE' }
];

function getUsers() {
  return users;
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'UP', service: 'users-service' }));
      return;
    }
    if (req.url === '/users') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ service: 'users-service', users: getUsers() }));
      return;
    }
    res.writeHead(404);
    res.end('Not found');
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => console.log(`users-service listening on ${PORT}`));
}

module.exports = { createServer, getUsers };
