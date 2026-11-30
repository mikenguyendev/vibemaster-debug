// U006-02: the generated zsh completion script inserts $0 unquoted, so a
// program path containing a space breaks completion. Uses zsh (bash on this
// machine is 3.2 without mapfile, so the bash template cannot be exercised here).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, writeFileSync, chmodSync, mkdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import yargs from '../../../index.mjs';

process.env.SHELL = '/bin/zsh';

function complete(dirName) {
  const root = mkdtempSync(join(tmpdir(), 'u006-'));
  const dir = join(root, dirName);
  mkdirSync(dir);
  const cli = join(dir, 'cli');
  // fake CLI that always offers the completion "alpha"
  writeFileSync(cli, '#!/bin/sh\necho alpha\n');
  chmodSync(cli, 0o755);

  let script = '';
  const origLog = console.log;
  console.log = s => {
    script += s;
  };
  try {
    yargs(['completion']).scriptName(cli).completion().exitProcess(false).parse();
  } finally {
    console.log = origLog;
  }
  assert.match(script, /--get-yargs-completions/, 'zsh template was generated');
  const scriptFile = join(root, 'compl.zsh');
  writeFileSync(scriptFile, script);
  const driver = join(root, 'driver.zsh');
  writeFileSync(
    driver,
    [
      'compdef() { : }',
      '_describe() { print -r -- "${(j: :)reply}" }',
      '_default() { print -r -- NONE }',
      'source "$1"',
      'words=(cli al); CURRENT=2; BUFFER="cli al"; CURSOR=6',
      '_cli_yargs_completions 2>/dev/null',
      '',
    ].join('\n')
  );
  const out = execFileSync('/bin/zsh', ['-f', driver, scriptFile], {
    encoding: 'utf8',
  }).trim();
  rmSync(root, {recursive: true, force: true});
  return out;
}

test('U006-02 control: zsh completion works when program path has no space', () => {
  assert.equal(complete('TestUserA'), 'alpha');
});

test('U006-02 zsh completion script works when program path contains a space', () => {
  const out = complete('Test User A');
  assert.equal(
    out,
    'alpha',
    'zsh completion produced nothing: program path with a space is inserted unquoted'
  );
});
