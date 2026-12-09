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

// Pattern: readonly followed by lowercase identifier (value position)
// In TypeScript, readonly is valid in type position like `readonly string` 
// but NOT in value position like `readonly myVar` or `readonly func()`
// Type keywords that CAN follow readonly in type position:
// string, number, boolean, symbol, bigint, object, Function, any, unknown, null, undefined, void, never
const typeKeywords = new Set([
  'string', 'number', 'boolean', 'symbol', 'bigint', 'object', 'Function', 
  'any', 'unknown', 'null', 'undefined', 'void', 'never', 'globalThis'
]);

// Pattern: readonly followed by identifier (lowercase first char = value, uppercase could be type)
// We only replace readonly when followed by lowercase identifier (value variable)
// Type names in TypeScript are typically PascalCase or lowercase type keywords
// Value identifiers are typically camelCase
const readonlyValuePattern = /readonly\s+([a-z][A-Za-z0-9_]*)/g;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const original = content;
  
  const newContent = content.replace(readonlyValuePattern, (match, ident) => {
    // Check if this looks like a type annotation (readonly followed by type keyword)
    if (typeKeywords.has(ident)) return match; // Keep readonly with type keywords
    
    totalFixed++;
    return ident; // Remove readonly before value identifier
  });
  
  if (newContent !== original) {
    fs.writeFileSync(file, newContent, 'utf-8');
    console.log('Fixed: ' + file);
  }
}

console.log('\nTotal files fixed:', totalFixed);