const fs = require('fs');

const ids = fs.readFileSync(0, 'utf8').trim().split('\n').map(Number);

const counts = new Map();
for (const id of ids) {
  counts.set(id, (counts.get(id) ?? 0) + 1) // smart
}

const leastCommon = [...counts] // didn't know you could do this with a map
  .sort((a, b) => a[1] - b[1])
  .slice(0, 3)
  .map(([id]) => id);

console.log(leastCommon, leastCommon.reduce((a, b) => a * b, 1));
