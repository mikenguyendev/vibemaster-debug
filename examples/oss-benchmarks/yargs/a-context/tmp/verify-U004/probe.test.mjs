import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U004-01: default command runs with no args even when a command is named null', () => {
  const ran = [];
  yargs([])
    .command('null', 'null cmd', () => {}, () => ran.push('null'))
    .command('*', 'default', () => {}, () => ran.push('default'))
    .parse();
  assert.deepEqual(ran, ['default'], `ran ${JSON.stringify(ran)}: default command was skipped in favour of the 'null' command`);
});

test('U004-02: async builder returning a different yargs instance', async () => {
  let err = null;
  let argv;
  try {
    argv = await yargs(['serve', '--port', '8080'])
      .command('serve', 'serve', async () => yargs([]).option('port', {type: 'number'}), () => {})
      .parse();
  } catch (e) {
    err = e;
  }
  console.log('async err:', err && err.message, 'argv:', argv);
  let syncErr = null, syncArgv;
  try {
    syncArgv = yargs(['serve', '--port', '8080'])
      .command('serve', 'serve', () => yargs([]).option('port', {type: 'number'}), () => {})
      .parse();
  } catch (e) {
    syncErr = e;
  }
  console.log('sync err:', syncErr && syncErr.message, 'argv:', syncArgv);
  assert.equal(err, null, `async builder returning another yargs instance crashed: ${err && err.message}`);
});
