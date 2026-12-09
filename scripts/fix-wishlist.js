const fs = require('fs');
const path = require('path');
const filePath = 'src/app/[locale]/(account)/wishlist/page.tsx';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('.map((_, i) => {')) {
    // Add biome-ignore comment before line 98
    lines.splice(i, 0, '					// biome-ignore lint/suspicious/noArrayIndexKey');
    break;
  }
}
fs.writeFileSync(filePath, lines.join('\n'));
console.log('Fixed wishlist page');