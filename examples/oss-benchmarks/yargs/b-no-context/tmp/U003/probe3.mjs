import yargs from '../../../index.mjs';

const calls = [
  ['help(undefined, msg)', y => y.help(undefined, 'Show help')],
  ['version(undefined, msg)', y => y.version(undefined, '1.0.0')],
  ['help(msg) only', y => y.help('h', 'Show help')],
  ['version(false)', y => y.version(false)],
];

for (const [name, fn] of calls) {
  const warns = [];
  const orig = console.warn;
  console.warn = m => warns.push(String(m).split('\n')[0]);
  let out;
  try {
    const y = fn(yargs(['--x']));
    out = typeof y === 'object' ? 'returned yargs instance' : String(y);
  } catch (e) {
    out = 'THREW: ' + e.message;
  } finally {
    console.warn = orig;
  }
  console.log(name, '=>', out, warns.length ? warns : 'no warning');
}
