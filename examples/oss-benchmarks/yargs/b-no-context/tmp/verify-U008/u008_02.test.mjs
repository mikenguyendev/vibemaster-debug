import {test} from 'node:test';
import assert from 'node:assert/strict';
import Yargs from '../../../index.mjs';

test('U008-02 shared middleware: global before-validation then command', () => {
  const audit = argv => {
    argv.x = argv.x ?? 'set';
    return argv;
  };
  const y = Yargs()
    .middleware(audit, true)
    .command(
      'serve',
      'desc',
      y2 => y2.option('x', {demandOption: true}),
      () => {},
      [audit]
    )
    .fail(msg => {
      throw new Error('FAIL:' + msg);
    });
  let err = null;
  try {
    y.parse(['serve']);
  } catch (e) {
    err = e;
  }
  assert.equal(
    err,
    null,
    'U008-02: global before-validation middleware did not run before validation: ' +
      (err && err.message)
  );
});
