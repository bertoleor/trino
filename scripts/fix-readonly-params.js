const fs = require('fs');
const path = require('path');

function walk(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      walk(filePath, fileList);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = walk('src');
let totalFixed = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const original = content;
  
  // Patrón para parámetros: nombre: tipo (donde tipo no empieza con readonly)
  // Coincide con: identificador: Tipo (en declaraciones de función y tipos)
  // Usar lookbehind para asegurar que está después de (, , o inicio
  const regex = /(?<=\(|,\s*)(\w+):\s*(?!readonly\b|Readonly\b|void|never|any|unknown|null|undefined|boolean|string|number|symbol|bigint|object|Function|Promise|Array|ReadonlyArray|Record|Partial|Required|Pick|Omit|Exclude|Extract|NonNullable|Parameters|ReturnType|ConstructorParameters|InstanceType|ThisType|keyof|infer)([A-Za-z_][A-Za-z0-9_]*)(\?|\b|<|\[)/g;
  
  const fixedContent = content.replace(regex, (match, paramName, typeName, rest) => {
    totalFixed++;
    return paramName + ': readonly ' + typeName + rest;
  });
  
  if (fixedContent !== original) {
    fs.writeFileSync(file, fixedContent, 'utf-8');
    console.log('Fixed: ' + file);
  }
}

console.log('\nTotal readonly params fixed: ' + totalFixed);