import test from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U018-01 alias() on an Object.prototype name', () => {
  let err = null;
  try {
    yargs(['--constructor', 'x']).alias('constructor', 'c').parse();
  } catch (e) {
    err = e.message;
  }
  assert.equal(err, null, 'U018-01 alias(constructor) threw at setup');
});

test('U018-02 positional numbers before -- with populate--', () => {
  const argv = yargs(['cmd', '1', '--', '2'])
    .parserConfiguration({'populate--': true})
    .parse();
  assert.equal(
    typeof argv._[1],
    'number',
    'U018-02 positional before -- left as string with populate--'
  );
});
