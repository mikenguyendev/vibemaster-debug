import {test} from 'node:test';
import assert from 'node:assert/strict';
import Yargs from '../../../index.mjs';

function failMsg(build) {
  let msg = null;
  build(Yargs([]))
    .fail(m => {
      msg = m;
    })
    .exitProcess(false)
    .parse();
  return msg;
}

test('U015-01 demand(key, undefined, msg) keeps custom message', () => {
  const m = failMsg(y => y.demand('x', undefined, 'opt msg'));
  assert.equal(m, 'opt msg', `U015-01 demand(key, undefined, msg) lost custom message, got: ${m}`);
});

test('U015-01 demand(1, undefined, msg) keeps custom message', () => {
  const m = failMsg(y => y.demand(1, undefined, 'need cmd'));
  assert.equal(m, 'need cmd', `U015-01 demand(1, undefined, msg) lost custom message, got: ${m}`);
});

test('U015-02 demandCommand(1, undefined, msg) does not throw and keeps msg', () => {
  const warns = [];
  const orig = console.warn;
  console.warn = (...a) => warns.push(a.join(' '));
  let m;
  try {
    m = failMsg(y => y.demandCommand(1, undefined, 'Need a command'));
  } finally {
    console.warn = orig;
  }
  console.log('warnings:', JSON.stringify(warns));
  assert.equal(m, 'Need a command', `U015-02 demandCommand(1, undefined, msg) lost custom message, got: ${m}`);
});
