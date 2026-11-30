import test from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

test('U005-01 help-only parse leaves stale command context', () => {
  const y = yargs(['deploy', 'prod']).command('deploy <env>', 'deploy', () => {}, () => {});
  y.showHelp(() => {});
  const argv = y.parseSync(['deploy', 'prod']);
  assert.equal(argv.env, 'prod', `env not bound after showHelp(); argv._=${JSON.stringify(argv._)}`);
});

test('U005-02 positional after -- not bound', () => {
  let msg = null, envSeen = 'unset';
  yargs(['deploy', '--', 'prod']).command('deploy <env>', 'deploy', () => {}, a => { envSeen = a.env; })
    .fail(m => { msg = m; }).parseSync();
  assert.equal(msg, null, `positional after -- rejected: ${msg}; env=${envSeen}`);
});
