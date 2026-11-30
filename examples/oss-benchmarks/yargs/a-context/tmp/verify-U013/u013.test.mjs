import {test} from 'node:test';
import assert from 'node:assert';
import yargs from '../../../index.mjs';

test('U013-01 command builder conflicts leak into parent', () => {
  const fails = [];
  const y = yargs()
    .option('a', {})
    .option('b', {})
    .option('c', {})
    .conflicts('a', 'b')
    .command('cmd', 'd', yy => yy.conflicts('a', 'c'), () => {})
    .fail(msg => {
      fails.push(msg);
    })
    .exitProcess(false);
  y.parse(['cmd']);
  const before = fails.length;
  y.parse(['--a', '1', '--c', '2']);
  assert.deepStrictEqual(
    fails.slice(before),
    [],
    'parent parse failed due to conflict leaked from command builder'
  );
});

test('U013-02 strip-dashed camelCase conflict reported twice', () => {
  const fails = [];
  yargs()
    .parserConfiguration({'strip-dashed': true})
    .option('fooBar', {})
    .option('bazQux', {})
    .conflicts('fooBar', 'bazQux')
    .fail(msg => {
      fails.push(msg);
    })
    .exitProcess(false)
    .parse(['--fooBar', '1', '--bazQux', '2']);
  assert.strictEqual(
    fails.length,
    1,
    'conflict message reported more than once with strip-dashed'
  );
});
