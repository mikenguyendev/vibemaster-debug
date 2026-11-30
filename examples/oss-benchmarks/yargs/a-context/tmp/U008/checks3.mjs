import yargs from '../../../index.mjs';

const z = yargs(['--get-yargs-completions']).completion('completion', (cur, argv, done = () => {}) => {
  setTimeout(() => done(['from-async-done']), 0);
  return undefined;
});
z.parse(['--get-yargs-completions', ''], undefined, undefined);
setTimeout(() => console.log('done-after-timeout'), 50);
