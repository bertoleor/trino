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

// Patrón para parámetros: nombre: tipo (sin readonly al inicio del tipo)
// Solo en contextos de parámetros de función
const paramRegex = /(\w+):\s*(?!readonly\b|Readonly\b|readonly\?|Readonly\?|void\b|never\b|any\b|unknown\b|null\b|undefined\b|boolean\b|string\b|number\b|symbol\b|bigint\b|object\b|Function\b|Promise|Array|ReadonlyArray|Record|Partial|Required|Pick|Omit|Exclude|Extract|NonNullable|Parameters|ReturnType|ConstructorParameters|InstanceType|ThisType|keyof|infer|String|Number|Boolean|Json|unknown)([A-Za-z_][A-Za-z0-9_]*)(\?|\b|<|\[)/g;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const original = content;
  
  const fixedContent = content.replace(paramRegex, (match, paramName, typeName, rest) => {
    // Verificar que esté en contexto de parámetro (después de (, , o inicio)
    const beforeMatch = content.substring(Math.max(0, match.index - 30), match.index);
    const isParam = /[\(:,]\s*$/.test(beforeMatch.trimEnd());
    if (isParam) {
      totalFixed++;
      return paramName + ': readonly ' + typeName + rest;
    }
    return match;
  });
  
  if (fixedContent !== original) {
    fs.writeFileSync(file, fixedContent, 'utf-8');
    console.log('Fixed: ' + file);
  }
}

console.log('\nTotal readonly params fixed: ' + totalFixed);