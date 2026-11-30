// a U008-01 / b U008-01: a .coerce() callback runs only on the first parse() of an instance.
import yargs from 'yargs';
import {report} from './_check.mjs';
const y = yargs().coerce('n', v => Number(v) * 10);
const first = y.parse(['--n', '1']).n;
const second = y.parse(['--n', '2']).n;
report(second !== 20, `first parse n=${first}, second parse n=${JSON.stringify(second)} (expected 10 and 20)`);
