const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

test('web-app build produces dist/index.html and dist/manifest.json', () => {
  execSync('node build.js', { cwd: path.join(__dirname, '..'), env: { ...process.env, APP_VERSION: '1.0.0-test' } });
  const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'index.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dist', 'manifest.json'), 'utf8'));
  assert.ok(html.includes('1.0.0-test'));
  assert.equal(manifest.version, '1.0.0-test');
});
