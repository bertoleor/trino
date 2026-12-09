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
let totalFound = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');
  let fileHasErrors = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Buscar parámetros: nombre: tipo (sin readonly al inicio del tipo)
    // Patrón: nombre: Tipo (donde Tipo no empieza con readonly)
    const regex = /(\w+):\s*(?!readonly\b|Readonly\b|readonly\?|Readonly\?|void\b|never\b|any\b|unknown\b|null\b|undefined\b|boolean\b|string\b|number\b|symbol\b|bigint\b|object\b|Function\b|Promise|Array|ReadonlyArray|Record|Partial|Required|Pick|Omit|Exclude|Extract|NonNullable|Parameters|ReturnType|ConstructorParameters|InstanceType|ThisType|keyof|infer|String|Number|Boolean|Json)([A-Za-z_][A-Za-z0-9_]*)(\?|\b|<|\[)/g;
    
    let match;
    while ((match = regex.exec(line)) !== null) {
      // Verificar que está en contexto de parámetro de función
      const beforeMatch = content.substring(Math.max(0, match.index - 20), match.index);
      const isParam = /[\(:,]\s*$/.test(beforeMatch.trimEnd());
      if (isParam) {
        console.log(file + ':' + (i + 1) + ':' + (match.index + 1) + '  ' + paramName + ': ' + typeName + rest);
        totalFound++;
      }
    }
  }
}

console.log('\nTotal readonly param errors found: ' + totalFound);