const fs = require('node:fs');
const path = require('node:path');
const root = process.env.DSH_INSTALL_DIR;
const term = process.argv[2] || 'show_view';
const starts = (process.argv[3] || '').split('|').filter(Boolean);
const maxSize = 1024 * 1024;
let scanned = 0;
let hits = 0;
function walk(dir, depth) {
  if (depth > 8 || hits >= 30) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git' || e.name === 'tests') continue;
      walk(p, depth + 1);
    } else if (e.isFile()) {
      if (!/\.(js|ts|tsx|jsx|md|json|yml|yaml|html|css)$/.test(e.name)) continue;
      let st;
      try { st = fs.statSync(p); } catch { continue; }
      if (st.size > maxSize) continue;
      scanned++;
      let text;
      try { text = fs.readFileSync(p, 'utf8'); } catch { continue; }
      if (text.includes(term)) {
        hits++;
        console.log('HIT ' + p.replace(root, '') + ' (' + st.size + ')');
      }
      if (hits >= 30) return;
    }
  }
}
for (const s of starts) walk(path.join(root, s), 0);
console.log('scanned=' + scanned + ' hits=' + hits);
