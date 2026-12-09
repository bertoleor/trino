const fs = require('fs');
const path = require('path');
function walk(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.css')) files.push(full);
  }
  return files;
}
const cssFiles = walk('src');
for (const file of cssFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('!important')) console.log(file + ':' + (i+1) + ': ' + l.trim());
  });
}
console.log('Done checking!');