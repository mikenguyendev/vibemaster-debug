import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U013-02: strip-dashed camelCase conflicts reported twice', () => {
  const errs = [];
  yargs()
    .parserConfiguration({'strip-dashed': true})
    .option('fooBar', {})
    .option('bazQux', {})
    .conflicts('fooBar', 'bazQux')
    .fail(msg => errs.push(msg))
    .parse(['--foo-bar', '1', '--baz-qux', '2']);
  assert.equal(errs.length, 1, 'conflict failure reported ' + errs.length + ' times');
});
