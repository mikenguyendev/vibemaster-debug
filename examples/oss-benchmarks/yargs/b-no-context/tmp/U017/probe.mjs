import yargs from '<bench>/run-b/index.mjs';

// Probe 1: async handler + parse callback that throws -> is the callback called twice?
let calls = 0;
const y1 = yargs(['cmd']).command('cmd', 'x', () => {}, async () => {
  await new Promise(r => setTimeout(r, 5));
});
await y1.parse('cmd', (err, argv) => {
  calls++;
  console.log('cb call', calls, 'err=', err && err.message, 'argv._=', argv && argv._);
  if (calls === 1) throw new Error('boom-from-callback');
}).catch(e => console.log('parse rejected with:', e.message));
console.log('async callback total calls:', calls);

// Probe 2: sync parse, callback throws -> is the parser left frozen?
const y2 = yargs([]).exitProcess(false);
try {
  y2.parse('--foo', () => { throw new Error('sync-cb-throw'); });
} catch (e) { console.log('sync parse threw:', e.message); }
// After the throw, a plain parse should not still be routed to the old callback.
let stale = 0;
const r = y2.parse('--bar 1');
console.log('second plain parse result:', JSON.stringify(r.bar), 'stale callback hits:', stale);
