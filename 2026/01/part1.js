const { log } = require('console');
const fs = require('fs');

let answer = null;

const temp = fs.readFileSync(0)
  .toString()
  .split('\n')
  .map(Number);

const mostCommon = findNMostCommon(temp, 3)
const product = mostCommon.reduce((prev, current, i) => {
  const actualPrev = i === 0 ? 1 : prev;
  return actualPrev * current
}, 0)
console.log(mostCommon, product);

function findNMostCommon(list, n) {
  const map = new Map();
  list.forEach(element => {
    const newValue = map.has(element) ? map.get(element) + 1 : 1
    map.set(element, newValue)
  });

  const sortedList = [...new Set(list)].sort((a, b) => {
    const aCount = map.get(a);
    const bCount = map.get(b);
    return bCount - aCount
  });

  return sortedList.slice(0, n)
}