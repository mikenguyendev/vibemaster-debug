import yargs from '../../../index.mjs';
const y = yargs().strict().exitProcess(false).fail(false).option('a', {type: 'string'});
console.log('parsed before', y.parsed);
try { y.parse('--bad', {ctxKey: 'leaked'}); } catch (e) { console.log('threw', e.message); }
console.log('parsed after throw', typeof y.parsed, y.parsed && y.parsed.argv);
const r = y.parse('--a x');
console.log('next argv', r);
const y2 = yargs().exitProcess(false).option('a', {type: 'string'});
y2.parse('--a x'); console.log('parsed after success', typeof y2.parsed);
const y3 = yargs().exitProcess(false).command('run', '', () => {}, async () => {});
const calls = [];
try {
  await y3.parse('run', (err) => { calls.push(err && err.message); if (!err) throw new Error('user callback failed'); });
} catch (e) { console.log('rejected', e.message); }
console.log('calls', calls);
