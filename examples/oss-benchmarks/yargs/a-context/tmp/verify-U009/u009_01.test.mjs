import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

function run(y, args) {
  let out = '';
  y.parse(args, (err, argv, output) => {
    out = output;
  });
  return out;
}

function build() {
  return yargs()
    .strict()
    .option('x', {describe: 'an option'})
    .command(
      'sub',
      'sub command',
      b => b.showHelpOnFail(false, 'SUB-MSG'),
      () => {}
    );
}

test('baseline: fresh instance shows help on top-level strict failure', () => {
  const out = run(build(), ['--unknown']);
  assert.match(out, /an option/, 'baseline help missing');
});

test('showHelpOnFail(false) from subcommand builder leaks into later top-level parse', () => {
  const y = build();
  run(y, ['sub']);
  const out = run(y, ['--unknown']);
  assert.match(out, /Unknown argument/);
  assert.ok(
    /an option/.test(out),
    'top-level failure lost its help output after subcommand set showHelpOnFail(false): ' +
      JSON.stringify(out)
  );
});
