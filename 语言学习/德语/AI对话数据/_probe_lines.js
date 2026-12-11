const fs = require('node:fs');
const path = require('node:path');
const root = process.env.DSH_INSTALL_DIR;
const rel = process.argv[2];
const term = process.argv[3];
const ctx = Number(process.argv[4] || 3);
const file = path.join(root, rel);
const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
const re = new RegExp(term, 'i');
let shown = 0;
for (let i = 0; i < lines.length; i++) {
  if (re.test(lines[i])) {
    console.log('--- line ' + (i + 1));
    for (let j = Math.max(0, i - ctx); j <= Math.min(lines.length - 1, i + ctx); j++) {
      console.log((j + 1) + ': ' + lines[j].slice(0, 400));
    }
    if (++shown >= 20) break;
  }
}
console.log('total lines=' + lines.length + ' shown=' + shown);
