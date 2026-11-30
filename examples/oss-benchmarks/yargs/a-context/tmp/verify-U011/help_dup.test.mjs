import {test} from 'node:test';
import assert from 'node:assert/strict';
import Yargs from '../../../index.mjs';

function help(setup) {
  let out = '';
  const y = Yargs([]).exitProcess(false).wrap(100);
  setup(y);
  y.showHelp(s => (out += s + '\n'));
  return out;
}

test('grouping an option with its short alias lists it once', () => {
  const out = help(y =>
    y
      .option('verbose', {alias: 'v', type: 'boolean', describe: 'verbose'})
      .group(['verbose', 'v'], 'Output:')
  );
  console.log(out);
  const n = out.split('\n').filter(l => l.includes('--verbose')).length;
  assert.equal(n, 1, `option --verbose listed ${n} times in help when its group also names alias v`);
});

test('grouping an option with its long alias lists it once', () => {
  const out = help(y =>
    y
      .option('foo', {alias: 'foobar', type: 'string', describe: 'foo desc'})
      .group(['foo', 'foobar'], 'Custom:')
  );
  console.log(out);
  const n = out.split('\n').filter(l => l.includes('--foobar')).length;
  assert.equal(n, 1, `option --foo listed ${n} times in help when its group also names alias foobar`);
});
