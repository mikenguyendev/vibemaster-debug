import test from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U019-01: async before-validation middleware gives same argv as sync', async () => {
  const sync = yargs(['--', '5']).middleware(a => a, true).parse();
  const asyncArgv = await yargs(['--', '5'])
    .middleware(async a => a, true)
    .parse();
  assert.deepEqual(sync._, [5]);
  assert.deepEqual(
    asyncArgv._,
    sync._,
    'U019-01 async before-validation middleware skipped kPostProcess (-- not copied, positional numbers not parsed)'
  );
});
