const path = require('path');
const yargs = require(path.resolve(process.argv[2]));
const y = yargs(['--n', '1']).coerce('n', v => Number(v) * 10).strict(false);
const a = y.parse(['--n', '1']);
const b = y.parse(['--n', '2']);
console.log('first parse n =', a.n, '; second parse n =', b.n);
const c = yargs([]).coerce('n', v => Number(v) * 10).parse(['--n', '2']);
console.log('fresh instance n =', c.n);
