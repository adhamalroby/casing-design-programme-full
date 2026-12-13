// Runs before every build: stops the build if the tool file is missing or its scripts have a syntax error.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const file = path.join(__dirname, '..', 'app', 'index.html');
if (!fs.existsSync(file)) { console.error('MISSING: app/index.html'); process.exit(1); }
const html = fs.readFileSync(file, 'utf8');
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) { console.error('No <script> blocks found in app/index.html'); process.exit(1); }
scripts.forEach((s, i) => {
  try { new vm.Script(s); }
  catch (e) { console.error('Syntax error in script ' + (i + 1) + ': ' + e.message); process.exit(1); }
});
console.log('OK: ' + scripts.length + ' scripts, ' + Math.round(html.length / 1024) + ' KB');
