const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
const lines = input.split('\n');
let errorCount = 0;
for (const line of lines) {
  if (line.includes('error')) errorCount++;
}
console.log('Error lines:', errorCount);
// Find all rule types
const ruleCounts = {};
for (const line of lines) {
  const match = line.match(/lint\/(.+?)\s/);
  if (match) {
    ruleCounts[match[1]] = (ruleCounts[match[1]] || 0) + 1;
  }
}
const sorted = Object.entries(ruleCounts).sort((a, b) => b[1] - a[1]);
for (const [rule, count] of sorted.slice(0, 15)) {
  console.log(count.toString().padStart(5) + '  ' + rule);
}
console.log('Total rules:', sorted.length);