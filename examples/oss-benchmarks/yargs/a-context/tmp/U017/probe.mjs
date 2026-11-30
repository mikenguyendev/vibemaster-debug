import yargs from '../../../index.mjs';
const y = yargs(['--x']).exitProcess(false).strict().option('a', {type: 'string'});
console.log('before parsed:', y.parsed);
try {
  y.parse(['--nope']);
  console.log('no throw');
} catch (e) {
  console.log('threw:', e.constructor.name, e.message);
}
console.log('after parsed:', typeof y.parsed, y.parsed && Object.keys(y.parsed));
// second parse on same instance
try {
  const r = y.parse(['--a', 'v']);
  console.log('second parse ok, a =', r.a);
} catch (e) { console.log('second threw:', e.message); }
