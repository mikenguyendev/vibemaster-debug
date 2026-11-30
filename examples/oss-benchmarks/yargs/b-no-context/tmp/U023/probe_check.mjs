import yargs from '../../../index.mjs';

// Default settings: exitProcess is on, no .fail handler, caller does not await.
// Run as: node probe_check.mjs sync|async
const mode = process.argv[2];
const f = mode === 'async'
  ? async () => { throw new Error('file not readable'); }
  : () => { throw new Error('file not readable'); };
yargs(['--n', '1']).check(f).parse();
console.log('after parse (should not reach here for sync)');
