import test from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U005-01 help-only parse leaves stale command context', () => {
  const y = yargs(['deploy', 'prod']).command('deploy <env>', 'deploy', () => {}, () => {});
  y.showHelp(() => {});
  const argv = y.parseSync(['deploy', 'prod']);
  assert.equal(argv.env, 'prod', `env not bound after showHelp(); argv._=${JSON.stringify(argv._)}`);
});
