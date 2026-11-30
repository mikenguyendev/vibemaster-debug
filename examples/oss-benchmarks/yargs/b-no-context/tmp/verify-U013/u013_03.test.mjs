import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U013-03: conflicts declared in middleware persists to next parse', () => {
  const errs = [];
  const y = yargs()
    .option('a', {})
    .option('b', {})
    .option('setup', {type: 'boolean'})
    .middleware(argv => {
      if (argv.setup) y.conflicts('a', 'b');
    }, true)
    .fail(msg => errs.push(msg));
  y.parse(['--setup']);
  y.parse(['--a', '1', '--b', '2']);
  assert.deepEqual(errs, [], 'conflict from earlier parse leaked: ' + JSON.stringify(errs));
});
