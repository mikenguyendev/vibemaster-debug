import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U006-01 CommandBuilderDefinition without builder runs its handler', async () => {
  let ran = false;
  let err = null;
  try {
    await yargs(['foo'])
      .command('foo', 'desc', {
        handler: () => {
          ran = true;
        },
      })
      .exitProcess(false)
      .fail((msg, e) => {
        throw e || new Error(msg);
      })
      .parse();
  } catch (e) {
    err = e;
  }
  assert.equal(
    err,
    null,
    `parse threw for {handler} builder definition without builder: ${err && err.message}`
  );
  assert.equal(ran, true, 'handler of {handler} builder definition (no builder) was never run');
});
