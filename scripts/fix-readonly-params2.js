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
  
  // Patrón para parámetros en líneas: nombre: tipo
  // Buscar líneas que tengan: nombre: Tipo (sin readonly al inicio del tipo)
  // Pero solo en contexto de parámetros de función
  
  const lines = content.split('\n');
  let changed = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Buscar patrón: espacio(opcional)nombre: tipo (sin readonly al inicio)
    // Pero no si ya tiene readonly al inicio
    const paramMatch = line.match(/^(\s+)(\w+):\s*(?!readonly\b|Readonly\b|void|never|any|unknown|null|undefined|boolean|string|number|symbol|bigint|object|Function|Promise|Array|ReadonlyArray|Record|Partial|Required|Pick|Omit|Exclude|Extract|NonNullable|Parameters|ReturnType|ConstructorParameters|InstanceType|ThisType|keyof|infer|String|Number|Boolean)([A-Za-z_][A-Za-z0-9_]*)(\?|\b|<|\[)/);
    
    if (paramMatch) {
      const indent = paramMatch[1];
      const paramName = paramMatch[2];
      const typeName = paramMatch[3];
      const rest = paramMatch[4];
      
      lines[i] = indent + paramName + ': readonly ' + typeName + rest;
      changed = true;
      totalFixed++;
    }
  }
  
  if (changed) {
    fs.writeFileSync(file, lines.join('\n'), 'utf-8');
    console.log('Fixed: ' + file);
  }
}

console.log('\nTotal readonly params fixed: ' + totalFixed);