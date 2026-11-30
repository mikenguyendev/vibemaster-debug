import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('coerce runs on every parse of the same instance', () => {
  const y = yargs().coerce('n', v => Number(v) * 10);
  const first = y.parse(['--n', '1']);
  assert.equal(first.n, 10);
  const second = y.parse(['--n', '2']);
  assert.equal(
    second.n,
    20,
    'coerce was skipped on the second parse of the same yargs instance'
  );
});

test('fresh instance coerces', () => {
  assert.equal(yargs().coerce('n', v => Number(v) * 10).parse(['--n', '2']).n, 20);
});
