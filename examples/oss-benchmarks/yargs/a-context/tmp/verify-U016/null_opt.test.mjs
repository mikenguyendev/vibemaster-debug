import test from 'node:test';
import assert from 'node:assert';
import yargs from '../../../index.mjs';

test('option(key, null) is treated like option(key) and does not crash', () => {
  let err = null;
  try {
    yargs([]).option('foo', null).parse();
  } catch (e) {
    err = e;
  }
  assert.strictEqual(
    err ? String(err) : null,
    null,
    'option(key, null) threw instead of treating null as {}'
  );
});
