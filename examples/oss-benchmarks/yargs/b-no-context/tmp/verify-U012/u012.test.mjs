import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

const run = (args, setup) => {
  const y = yargs()
    .exitProcess(false)
    .fail((msg, err) => {
      throw err || new Error('FAIL: ' + msg);
    });
  setup(y);
  return y.parse(args);
};
const outcome = fn => {
  try {
    fn();
    return 'ok';
  } catch (e) {
    return `${e.constructor.name}: ${e.message}`;
  }
};

test('U012-01 string choices accept --level 1', () => {
  const r = outcome(() =>
    run(['--level', '1'], y => y.option('level', {choices: ['1', '2', '3']}))
  );
  assert.equal(
    r,
    'ok',
    'U012-01 listed string choice "1" was rejected after number conversion'
  );
});

test('U012-02 conflicts ignores a default-only option', () => {
  const r = outcome(() =>
    run(['--json'], y =>
      y
        .option('json', {type: 'boolean'})
        .option('table', {type: 'boolean', default: false})
        .conflicts('json', 'table')
    )
  );
  assert.equal(
    r,
    'ok',
    'U012-02 conflicts fired on a default value the user did not pass'
  );
});

test('U012-03 --constructor does not crash', () => {
  const r = outcome(() => run(['--constructor', 'x'], y => y));
  assert.equal(r, 'ok', 'U012-03 inherited prototype key crashed conflicting()');
});

test('U012-04 failed implications are on separate lines', () => {
  let msg = '';
  try {
    run(['--a', '1', '--c', '1'], y => y.implies('a', 'b').implies('c', 'd'));
  } catch (e) {
    msg = e.message;
  }
  assert.equal(
    msg.split('\n').length,
    3,
    'U012-04 implication entries share one line: ' + JSON.stringify(msg)
  );
});

test('U012-05 command conflicts do not leak after handler throws', () => {
  const y = yargs()
    .exitProcess(false)
    .fail((msg, err) => {
      throw err || new Error('FAIL: ' + msg);
    })
    .command(
      'build',
      'b',
      b => b.conflicts('a', 'b'),
      () => {
        throw new Error('handler boom');
      }
    );
  try {
    y.parse(['build']);
  } catch (e) {
    // expected
  }
  const r = outcome(() => y.parse(['--a', '1', '--b', '1']));
  assert.equal(r, 'ok', 'U012-05 build command conflicts leaked into a later parse');
});
