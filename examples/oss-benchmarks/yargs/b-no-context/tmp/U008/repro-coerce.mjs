// Scratch check for U008: does a coerce middleware still run on the second parse of the same yargs instance?
import Yargs from '../../../index.mjs';

const coerce = v => Number(v) * 10;

const y = Yargs([]).option('n', {coerce}).exitProcess(false);
console.log('parse 1 (--n 1):', JSON.stringify(y.parse(['--n', '1']).n));
console.log('parse 2 (--n 2):', JSON.stringify(y.parse(['--n', '2']).n));

const fresh = Yargs([]).option('n', {coerce}).exitProcess(false);
console.log('fresh instance (--n 2):', JSON.stringify(fresh.parse(['--n', '2']).n));

const c = Yargs([]).coerce('n', coerce).exitProcess(false);
console.log('coerce() parse 1:', JSON.stringify(c.parse(['--n', '1']).n));
console.log('coerce() parse 2:', JSON.stringify(c.parse(['--n', '3']).n));
