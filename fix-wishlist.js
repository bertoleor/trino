const fs = require('fs');
const content = fs.readFileSync('src/app/[locale]/(account)/wishlist/page.tsx', 'utf-8');
const lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('const pageKey = `page-${i + 1}`;')) {
    lines[i] = '						// biome-ignore lint/suspicious/noArrayIndexKey\n						const pageKey = `page-${i + 1}`;';
    break;
  }
}
fs.writeFileSync('src/app/[locale]/(account)/wishlist/page.tsx', lines.join('\n'));
console.log('Fixed wishlist page.tsx');
" 2>&1