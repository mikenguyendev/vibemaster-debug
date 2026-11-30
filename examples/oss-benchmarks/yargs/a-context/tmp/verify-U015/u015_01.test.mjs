import {test} from 'node:test';
import assert from 'node:assert';
import yargs from '../../../index.mjs';

function run(build) {
  let msg = null;
  build(yargs([]).exitProcess(false).fail(m => { msg = m; })).parse();
  return msg;
}

test('demand(key, undefined, msg) keeps the custom message', () => {
  const m = run(y => y.demand('name', undefined, 'Name is required'));
  assert.strictEqual(m, 'Name is required', `demand() dropped custom message after undefined max, got: ${m}`);
});

test('demandCommand(1, undefined, msg) keeps the custom message', () => {
  const m = run(y => y.demandCommand(1, undefined, 'Provide a command'));
  assert.strictEqual(m, 'Provide a command', `demandCommand() dropped custom message after undefined max, got: ${m}`);
});
