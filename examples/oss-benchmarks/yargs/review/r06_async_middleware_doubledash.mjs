// a U019-01: an async before-validation middleware skips `--` and positional-number handling.
import yargs from 'yargs';
import {report} from './_check.mjs';
const sync = yargs(['--', '5']).middleware(argv => argv, true).parse();
const asyn = await yargs(['--', '5']).middleware(async argv => argv, true).parse();
const show = a => JSON.stringify({_: a._, '--': a['--']});
report(JSON.stringify(sync._) !== JSON.stringify(asyn._), `sync middleware: ${show(sync)}; async middleware: ${show(asyn)}`);
