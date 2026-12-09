const fs = require('fs');
const path = require('path');
function walk(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.includes('confirmacion')) files.push(full);
  }
  return files;
}
console.log(walk('src').join('\n'));