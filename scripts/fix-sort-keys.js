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

// Función para ordenar las claves de un objeto literal
function sortObjectKeys(objStr) {
  // Patrón para encontrar objetos: { clave: valor, clave2: valor2 }
  // Esta es una simplificación, no maneja objetos anidados complejos
  return objStr.replace(/(\{[^{}]*\})/g, (match) => {
    // Solo procesar objetos simples sin llaves anidadas
    if (match.includes('{') || match.includes('}')) return match;
    
    const inner = match.slice(1, -1).trim();
    if (!inner) return match;
    
    // Dividir por comas que no estén dentro de strings
    const pairs = [];
    let current = '';
    let inString = false;
    let stringChar = '';
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (ch === '"' || ch === "'") {
        if (!inString) { inString = true; stringChar = ch; }
        else if (ch === stringChar && inner[i-1] !== '\\') { inString = false; stringChar = ''; }
        current += ch;
      } else if (ch === ',' && !inString) {
        pairs.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) pairs.push(current.trim());
    
    // Ordenar pares por clave
    pairs.sort((a, b) => {
      const keyA = a.split(':')[0].trim().replace(/^["']|["']$/g, '');
      const keyB = b.split(':')[0].trim().replace(/^["']|["']$/g, '');
      return keyA.localeCompare(keyB);
    });
    
    return '{ ' + pairs.join(', ') + ' }';
  });
}

for (const file of files) {
  let content = fs.readFileSync(file, 'utf-8');
  const original = content;
  
  // Buscar y ordenar objetos literales simples
  const newContent = content.replace(/(\{[^{}]*:[^{}]*\})/g, (match) => {
    // Solo objetos simples sin llaves anidadas
    if (match.includes('{') || match.includes('}')) return match;
    return sortObjectKeys(match);
  });
  
  if (newContent !== original) {
    fs.writeFileSync(file, newContent, 'utf-8');
    console.log('Fixed: ' + file);
    totalFixed++;
  }
}

console.log('\nTotal files fixed: ' + totalFixed);