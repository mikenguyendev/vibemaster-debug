import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('showHelpOnFail(false) in a subcommand builder must not leak to later top-level parses', () => {
  const errors = [];
  const y = yargs()
    .exitProcess(false)
    .option('req', {demandOption: true, describe: 'required option'})
    .command('sub', 'a subcommand', b => b.showHelpOnFail(false), () => {});
  const origErr = console.error;
  console.error = (...a) => errors.push(a.join(' '));
  try {
    try {
      y.parse(['sub', '--req', 'x']);
    } catch (e) {
      errors.push('first parse threw: ' + e.message);
    }
    errors.length = 0;
    try {
      y.parse([]);
    } catch (e) {
      // expected: missing required argument
    }
  } finally {
    console.error = origErr;
  }
  const out = errors.join('\n');
  assert.ok(
    out.includes('Missing required argument'),
    'expected failure message, got: ' + out
  );
  assert.ok(
    out.includes('Options:'),
    'top-level failure printed no help text: showHelpOnFail(false) from sub builder leaked'
  );
});
