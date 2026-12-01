const fs = require('fs');

const password = fs.readFileSync(0)
    .toString()
    .split('\n')
    .map(line => getHighestBatteries(line))
    .reduce((a, b) => parseInt(a) + parseInt(b), 0)


function getHighestBatteries(s) {
    let first = parseInt(s[0])
    let second = parseInt(s[1])

    for (let i = 2; i < s.length; i++) {
        const n = parseInt(s[i])
        if (n > first) {
            first = n
            continue
        }

        if (n > second) {
            second = n
        }
    }

    console.log(first, second);
    
    return first.toString() + second.toString()
}

console.log(password);
