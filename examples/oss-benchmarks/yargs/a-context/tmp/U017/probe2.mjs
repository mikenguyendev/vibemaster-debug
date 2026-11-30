import yargs from '../../../index.mjs';
const calls = [];
const y = yargs([]).command('x', 'desc', () => {}, async () => {});
const p = y.parse(['x'], (err, argv) => {
  calls.push(err ? 'err:' + (err.message || err) : 'ok');
  if (!err) throw new Error('user callback failed');
});
Promise.resolve(p).then(
  () => console.log('resolved', calls),
  e => console.log('rejected', e && e.message, calls)
);
