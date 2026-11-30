import Y from '../../../index.mjs';

const y = Y().option('n', {choices: [1, 2, 3]}).exitProcess(false);
console.log('stored choices:', JSON.stringify(y.getOptions().choices));
const r = y.getCompletion(['--n', ''], (err, c) => console.log('callback', err && err.message, JSON.stringify(c)));
console.log('returned', r);

const y2 = Y().option('n', {choices: ['1', '2']}).exitProcess(false);
y2.getCompletion(['--n', ''], (err, c) => console.log('string choices callback', err && err.message, JSON.stringify(c)));

const y3 = Y().option('foo', {type: 'string'}).exitProcess(false);
y3.getCompletion(['--foo', 'x', '--f'], (err, c) => console.log('alias-less key after parse', err && err.message, JSON.stringify(c)));
