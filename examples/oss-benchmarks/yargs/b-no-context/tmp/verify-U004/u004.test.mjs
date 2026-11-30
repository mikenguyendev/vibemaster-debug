import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U004-01: aliases array + {builder, handler} definition', () => {
  let ran = false;
  let n;
  let err = null;
  try {
    yargs()
      .command(['foo', 'f'], 'desc', {
        builder: y => y.option('n', {type: 'number'}),
        handler: argv => {
          ran = true;
          n = argv.n;
        },
      })
      .exitProcess(false)
      .fail((msg, e) => {
        throw e || new Error(msg);
      })
      .parse(['foo', '--n', '3']);
  } catch (e) {
    err = e;
  }
  assert.equal(
    err,
    null,
    `U004-01 aliased command with {builder,handler} threw: ${err && err.message}`
  );
  assert.equal(
    ran,
    true,
    'U004-01 handler of aliased command with {builder,handler} never ran'
  );
  assert.equal(n, 3);
});

test('U004-01 control: single string name works', () => {
  let ran = false;
  yargs()
    .command('foo', 'desc', {
      builder: y => y.option('n', {type: 'number'}),
      handler: () => {
        ran = true;
      },
    })
    .parse(['foo', '--n', '3']);
  assert.equal(ran, true);
});

test('U004-02: empty names array is silently accepted', () => {
  let err = null;
  let commands;
  try {
    const y = yargs().command([], 'desc', {}, () => {});
    commands = y.getInternalMethods().getCommandInstance().getCommands();
  } catch (e) {
    err = e;
  }
  assert.notEqual(
    err,
    null,
    `U004-02 empty command names array raised no error; registered: ${JSON.stringify(commands)}`
  );
});
