const fs = require('node:fs');
const path = require('node:path');

const version = process.env.APP_VERSION || '1.0.0';
const distDir = path.join(__dirname, 'dist');
fs.mkdirSync(distDir, { recursive: true });

const html = fs.readFileSync(path.join(__dirname, 'src', 'index.html'), 'utf8')
  .replace('__APP_VERSION__', version);

fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
fs.writeFileSync(
  path.join(distDir, 'manifest.json'),
  JSON.stringify({ app: 'lab10-web-app', version, builtAt: new Date().toISOString() }, null, 2),
  'utf8'
);

console.log(`Web app built into dist/ (version=${version})`);
