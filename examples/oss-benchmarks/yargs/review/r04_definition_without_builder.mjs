// a U006-01: .command(name, desc, {handler}) without a builder never runs the handler.
import yargs from 'yargs';
import {report} from './_check.mjs';
let ran = false, error = null;
try {
  yargs(['foo']).command('foo', 'desc', {handler: () => { ran = true; }}).exitProcess(false).parse();
} catch (e) { error = e.message; }
report(!ran, `handler ran: ${ran}${error ? ', parse() threw: ' + error : ''}`);
