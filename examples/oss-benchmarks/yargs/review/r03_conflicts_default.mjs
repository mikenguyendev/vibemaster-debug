// b U012-02 / b U013-01: conflicts() fires when the other option only has its default value.
import yargs from 'yargs';
import {report} from './_check.mjs';
let error = null;
yargs(['--json'])
  .option('json', {type: 'boolean'})
  .option('table', {type: 'boolean', default: false})
  .conflicts('json', 'table')
  .exitProcess(false)
  .fail(msg => { error = msg; })
  .parse();
report(error !== null, `only --json given, table has default false: ${error ? 'failed: ' + error : 'accepted'}`);
