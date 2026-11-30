// b U004-01: .command(['foo', 'f'], desc, {builder, handler}) loses its builder and handler.
import yargs from 'yargs';
import {report} from './_check.mjs';
let got = 'handler not run', error = null;
try {
  yargs(['f', '--n', '3'])
    .command(['foo', 'f'], 'desc', {builder: y => y.option('n', {type: 'number'}), handler: a => { got = a.n; }})
    .exitProcess(false).parse();
} catch (e) { error = e.message; }
report(got !== 3, `n in handler: ${JSON.stringify(got)}${error ? ', parse() threw: ' + error : ''}`);
