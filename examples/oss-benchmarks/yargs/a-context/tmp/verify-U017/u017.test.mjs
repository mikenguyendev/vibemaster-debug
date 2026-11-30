import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U017-01 state from a parse() that threw does not leak into the next parse', () => {
  const y = yargs().strict().exitProcess(false).fail(false).option('a', {type: 'string'});
  assert.throws(() => y.parse('--bad', {ctxKey: 'from-failed-call'}), /Unknown argument/);
  const argv = y.parse('--a x');
  assert.equal(argv.ctxKey, undefined, 'U017-01: parse context of the failed call leaked into the next argv (kUnfreeze skipped)');
});

test('U017-02 parse callback that throws on success is not called a second time', async () => {
  const y = yargs().exitProcess(false).command('run', '', () => {}, async () => {});
  const calls = [];
  await assert.rejects(
    y.parse('run', err => {
      calls.push(err ? err.message : null);
      if (!err) throw new Error('user callback failed');
    })
  );
  assert.equal(calls.length, 1, 'U017-02: parse callback called twice, second time with its own exception as err');
});
