// Verifier tests for U007. Run: node --test .vmd/tmp/verify-U007/completion.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import yargs from '../../../index.mjs';

process.env.SHELL = '/bin/bash';
delete process.env.ZSH_NAME;

function captureLog(fn) {
  const lines = [];
  const orig = console.log;
  console.log = (...a) => lines.push(a.join(' '));
  try {
    fn();
  } finally {
    console.log = orig;
  }
  return lines;
}

test('U007-01: absolute .js entry path is emitted as a usable path', () => {
  const entry = '/usr/local/lib/node_modules/mytool/bin/cli.js';
  // getDollarZero keeps the absolute path when the relative form is not shorter
  // (yargs-factory.ts:1570-1571). From a home directory it is not shorter:
  const rel = path.posix.relative('/Users/testuser', entry);
  assert.ok(rel.length >= entry.length, 'precondition: rebase not shorter');

  const out = captureLog(() => yargs([]).showCompletionScript(entry)).join('\n');
  const line = out.split('\n').find(l => l.includes('--get-yargs-completions'));
  assert.ok(
    !line.includes('.//usr/local/lib/node_modules/mytool/bin/cli.js'),
    'U007-01 completion script invokes .//usr/local/lib/node_modules/mytool/bin/cli.js (cwd-relative, does not exist)'
  );
});

test('U007-02: -no-<short key> offered although parser does not negate it', async () => {
  const y = yargs([])
    .help(false)
    .version(false)
    .parserConfiguration({'boolean-negation': true})
    .option('v', {type: 'boolean'});
  const completions = await y.getCompletion(['-']);
  const parsed = yargs([]).option('v', {type: 'boolean'}).parse(['-no-v']);
  assert.notEqual(parsed.v, false, 'precondition: parser does not treat -no-v as negation');
  assert.ok(
    !completions.some(c => c.startsWith('-no-v')),
    'U007-02 completion offered -no-v, which the parser reads as short flags -n -o'
  );
});

function makeCli() {
  return yargs([])
    .exitProcess(false)
    .help(false)
    .version(false)
    .command('cmd [fruit] [fruit2]', 'command', sub =>
      sub
        .positional('fruit', {choices: ['apple1', 'banana1']})
        .positional('fruit2', {choices: ['apple2', 'banana2']})
    );
}
function complete(inst, args) {
  return captureLog(() => inst.parse(['--get-yargs-completions', './c', ...args]));
}

test('U007-03: stale indexAfterLastReset skews positional choices on reuse', () => {
  assert.deepEqual(complete(makeCli(), ['cmd', '']), ['apple1', 'banana1']);
  const reused = makeCli();
  complete(reused, ['x', 'y', 'z', 'cmd', '']);
  assert.deepEqual(
    complete(reused, ['cmd', '']),
    ['apple1', 'banana1'],
    'U007-03 reused instance lost positional choices after an earlier completion'
  );
});
