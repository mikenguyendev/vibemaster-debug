import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U013-01: default on a conflicting option fails when only partner given', () => {
  const errs = [];
  yargs()
    .option('a', {default: 'x'})
    .option('b', {})
    .conflicts('a', 'b')
    .fail(msg => errs.push(msg))
    .parse(['--b', '2']);
  assert.deepEqual(errs, [], 'defaulted option a counted as set: ' + JSON.stringify(errs));
});
