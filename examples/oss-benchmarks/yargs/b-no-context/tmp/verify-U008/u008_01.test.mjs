import {test} from 'node:test';
import assert from 'node:assert/strict';
import Yargs from '../../../index.mjs';

test('U008-01 coerce runs on every parse of a reused instance', () => {
  const y = Yargs().option('n', {coerce: v => Number(v) * 10});
  const a1 = y.parse(['--n', '1']);
  const a2 = y.parse(['--n', '2']);
  assert.equal(a1.n, 10);
  assert.equal(
    a2.n,
    20,
    'U008-01: coerce was skipped on second parse of the same yargs instance'
  );
});
