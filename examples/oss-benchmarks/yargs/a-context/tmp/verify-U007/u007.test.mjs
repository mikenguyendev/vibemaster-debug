import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U007-01 numeric choices completion', async () => {
  delete process.env.SHELL;
  let err = null;
  let result;
  try {
    result = await yargs()
      .option('n', {choices: [1, 2, 3]})
      .completion()
      .getCompletion(['--n', '']);
  } catch (e) {
    err = e;
  }
  assert.equal(
    err && String(err),
    null,
    'U007-01: completion of numeric choices threw instead of listing candidates'
  );
  assert.deepEqual(result.map(String), ['1', '2', '3']);
});

test('U007-02 zsh multi-line command description', async () => {
  process.env.SHELL = '/bin/zsh';
  try {
    const completions = await yargs()
      .command('deploy', 'Deploy the app\nto the server')
      .completion()
      .getCompletion(['']);
    const withNewline = completions.filter(c => /[\r\n]/.test(c));
    assert.deepEqual(
      withNewline,
      [],
      'U007-02: zsh command candidate contains a newline and is split in two'
    );
  } finally {
    delete process.env.SHELL;
  }
});
