const http = require('node:http');

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || 'local';
const APP_VERSION = process.env.APP_VERSION || '1.0.0';

const items = [
  { id: 1, name: 'CI/CD Pipeline', status: 'active' },
  { id: 2, name: 'Docker Registry (GHCR)', status: 'active' },
  { id: 3, name: 'ntfy.sh Notifications', status: 'active' }
];

function formatInfo(env, version) {
  return {
    service: 'lab10-monolith',
    type: 'monolith',
    environment: env,
    version: version,
    timestamp: new Date().toISOString()
  };
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'UP', service: 'monolith', env: APP_ENV }));
      return;
    }

    if (req.url === '/api/info') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(formatInfo(APP_ENV, APP_VERSION)));
      return;
    }

    if (req.url === '/api/items') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ count: items.length, items }));
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8"><title>Lab10 Monolith</title>
<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 16px;background:#0f172a;color:#e2e8f0}
.card{background:#1e293b;padding:20px;border-radius:10px;border:1px solid #334155}
code{background:#0f172a;padding:2px 6px;border-radius:4px;color:#38bdf8}</style></head>
<body><div class="card">
<h1>Lab 10 – Aplikacja Monolityczna</h1>
<p>Środowisko: <code>${APP_ENV}</code> | Wersja: <code>${APP_VERSION}</code></p>
<p>Endpointy: <code>/health</code>, <code>/api/info</code>, <code>/api/items</code></p>
</div></body></html>`);
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`Monolith running on port ${PORT} (env=${APP_ENV}, version=${APP_VERSION})`);
  });
}

module.exports = { createServer, formatInfo };
