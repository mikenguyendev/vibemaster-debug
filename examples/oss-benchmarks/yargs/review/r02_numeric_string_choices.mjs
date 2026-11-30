// a U012-01 / b U012-01: string choices that look like numbers reject a valid value.
import yargs from 'yargs';
import {report} from './_check.mjs';
let error = null;
const argv = yargs(['--level', '1'])
  .options({level: {choices: ['1', '2', '3']}})
  .exitProcess(false)
  .fail(msg => { error = msg; })
  .parse();
report(error !== null, `--level 1 with choices ['1','2','3']: ${error ? 'failed: ' + error.replace(/\n/g, ' ') : 'accepted, level=' + JSON.stringify(argv.level)}`);
