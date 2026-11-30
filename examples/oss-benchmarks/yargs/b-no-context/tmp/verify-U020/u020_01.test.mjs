import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('strictCommands+strictOptions: parse callback gets the unknown-command error', async () => {
  const msg = await new Promise(resolve => {
    yargs()
      .command('known', 'a command', () => {}, () => {})
      .strictCommands()
      .strictOptions()
      .exitProcess(false)
      .parse(['bogus', '--nope'], err => resolve(err && err.message));
  });
  assert.equal(
    msg,
    'Unknown command: bogus',
    'unknown-option error overwrote the unknown-command error passed to the parse callback'
  );
});
