import yargs from '../../../index.mjs';

const mode = process.argv[2];
const fn = mode === 'async3'
  ? (cur, argv, done) => { setTimeout(() => done(['from-async-done']), 0); }
  : (cur, argv, done = () => {}) => { setTimeout(() => done(['from-async-done']), 0); };
yargs(['--get-yargs-completions']).completion('completion', fn).parse(['--get-yargs-completions', ''], undefined, undefined);
