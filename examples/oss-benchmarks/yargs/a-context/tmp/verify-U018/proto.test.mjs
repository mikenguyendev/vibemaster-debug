import {test} from 'node:test';
import assert from 'node:assert';
import yargs from '../../../index.mjs';

test('choices on option named constructor', () => {
  let err = null;
  try {
    yargs([]).choices('constructor', ['a', 'b']).parse();
  } catch (e) {
    err = e;
  }
  assert.strictEqual(err, null, `choices('constructor') threw during setup: ${err && err.message}`);
});

test('alias on option named toString', () => {
  let err = null;
  try {
    yargs([]).option('toString', {alias: 't'}).parse();
  } catch (e) {
    err = e;
  }
  assert.strictEqual(err, null, `option('toString',{alias}) threw during setup: ${err && err.message}`);
});
