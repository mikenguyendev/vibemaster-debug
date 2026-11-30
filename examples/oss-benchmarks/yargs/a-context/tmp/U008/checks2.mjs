import yargs from '../../../index.mjs';
const y = yargs([]).coerce('n', v => Number(v) * 10).strict(false);
y.parse(['--n', '1']);
y.getInternalMethods().reset();
console.log('after reset, n =', y.parse(['--n', '2']).n);
// completion arity: sync function that declares a defaulted third param
const z = yargs(['--get-yargs-completions']).completion('completion', (cur, argv, done = () => {}) => ['alpha', 'beta']);
z.parse(['--get-yargs-completions', ''], undefined, undefined);
