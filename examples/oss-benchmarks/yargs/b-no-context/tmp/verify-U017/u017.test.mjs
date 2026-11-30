import test from 'node:test';
import assert from 'node:assert';
import Yargs from '../../../index.mjs';

function quiet(y) {
  const logger = y.getInternalMethods().getLoggerInstance();
  logger.error = () => {};
  logger.log = () => {};
  return y;
}

test('U017-01 builder options leak after a failed synchronous parse', () => {
  const y = quiet(
    Yargs()
      .exitProcess(false)
      .strict()
      .command('a', 'cmd a', yy => yy.option('foo', {type: 'boolean'}), () => {})
  );
  assert.throws(() => y.parse(['a', '--bad']));
  // '--foo' is only defined inside command a's builder; at top level strict mode must reject it
  let threw = false;
  try {
    y.parse(['--foo']);
  } catch {
    threw = true;
  }
  assert.strictEqual(
    threw,
    true,
    'option foo from failed parse of command a leaked into the next top-level parse'
  );
});

test('U017-02 parse callback called twice when it throws on async success', async () => {
  let calls = 0;
  const y = quiet(Yargs().command('a', 'cmd a', () => {}, async () => {}));
  try {
    await y.parse(['a'], () => {
      calls++;
      if (calls === 1) throw new Error('boom');
    });
  } catch {
    // expected: the callback's own error propagates
  }
  assert.strictEqual(
    calls,
    1,
    'parse callback ran a second time with its own thrown error'
  );
});

test('U017-03 parseAsync throws synchronously instead of rejecting', async () => {
  const y = quiet(Yargs().exitProcess(false).strict());
  let syncThrow = false;
  let p;
  try {
    p = y.parseAsync(['--unknown']);
  } catch {
    syncThrow = true;
  }
  if (p) await p.catch(() => {});
  assert.strictEqual(
    syncThrow,
    false,
    'parseAsync threw synchronously instead of returning a rejected promise'
  );
});
