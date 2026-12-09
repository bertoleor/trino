const fs = require('fs');
const path = require('path');

function walk(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) files.push(full);
  }
  return files;
}

const files = walk('src');
let totalFixed = 0;

// TypeScript type keywords that can follow readonly in type position
const typeKeywords = new Set([
  'string', 'number', 'boolean', 'symbol', 'bigint', 'object', 'Function',
  'any', 'unknown', 'null', 'undefined', 'void', 'never'
]);

// Pattern: readonly followed by identifier (value position)
// In TypeScript, readonly is valid in type annotations like `readonly string`
// but NOT as a value modifier like `readonly myVar` or `readonly func()`
// Type keywords (string, number, boolean, etc.) are valid after readonly in type position
// Value identifiers (variable names, function calls) are NOT valid after readonly

const readonlyValuePattern = /readonly\s+([a-zA-Z_][A-Za-z0-9_]*)/g;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const original = content;
  
  const newContent = content.replace(readonlyValuePattern, (match, ident) => {
    // Don't replace type keywords - readonly string, readonly number, etc. are valid types
    if (typeKeywords.has(ident)) return match;
    
    totalFixed++;
    return ident; // Remove readonly before value identifier
  });
  
  if (newContent !== original) {
    fs.writeFileSync(file, newContent, 'utf-8');
    console.log('Fixed: ' + file);
  }
}

console.log('\nTotal readonly fixes:', totalFixed);