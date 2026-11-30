// b U023-01: an async check() that throws skips .fail() and rejects parse() instead.
import yargs from 'yargs';
import {report} from './_check.mjs';
let failCalled = false, rejected = null;
try {
  await yargs([]).check(async () => { throw new Error('file not readable'); })
    .exitProcess(false).fail(() => { failCalled = true; }).parse();
} catch (e) { rejected = e.message; }
report(!failCalled, `.fail() called: ${failCalled}${rejected ? ', parse() rejected with: ' + rejected : ''}`);
