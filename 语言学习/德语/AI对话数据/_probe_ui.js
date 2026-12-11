const fs = require('node:fs');
const path = require('node:path');
const root = path.join(process.env.DSH_INSTALL_DIR, 'node_modules', '@deepseek-ai');
for (const p of ['dsh-client-ui-attachment','dsh-client-ui-deliverables','dsh-tool-present','dsh-attachment','dsh-client-ui-file-actions','dsh-client-ui-sidebar-documentpreview','dsh-deliverable-file-references']) {
  const dir = path.join(root, p);
  let items = [];
  try { items = fs.readdirSync(dir); } catch (e) { console.log(p, 'ERR', e.message); continue; }
  console.log('== ' + p + ' :: ' + items.join(', '));
}
