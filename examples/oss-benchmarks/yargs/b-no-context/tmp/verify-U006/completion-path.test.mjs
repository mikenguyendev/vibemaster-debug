import {test} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {Completion} from '../../../build/lib/completion.js';

const shim = {getEnv: () => undefined, path};

test('U006-01: absolute .js $0 must not get a ./ prefix', () => {
  const c = new Completion({}, {}, {}, shim);
  const script = c.generateCompletionScript(
    '/usr/local/lib/node_modules/app/bin/cli.js',
    'completion'
  );
  assert.ok(
    !script.includes('.//usr/local/lib/node_modules/app/bin/cli.js'),
    'absolute app path was rewritten to .//usr/local/... which resolves under cwd'
  );
});

test('U006-02: app path with a space must be quoted in the bash template', () => {
  const c = new Completion({}, {}, {}, shim);
  const script = c.generateCompletionScript('/opt/My Tools/app/bin/cli', 'completion');
  assert.ok(
    !script.includes('< <(/opt/My Tools/app/bin/cli --get-yargs-completions'),
    'app path containing a space is inserted unquoted and gets word-split'
  );
});
