import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {applyExtends} from '../../../build/lib/utils/apply-extends.js';
import shim from '../../../lib/platform-shims/esm.mjs';

function tmp() {
  return realpathSync(mkdtempSync(join(tmpdir(), 'u023-')));
}

test('U023-01: module extends installed in the consuming project is resolved', () => {
  const project = tmp();
  try {
    const pkg = join(project, 'node_modules', 'acme-yargs-config');
    mkdirSync(pkg, {recursive: true});
    writeFileSync(
      join(pkg, 'package.json'),
      JSON.stringify({name: 'acme-yargs-config', version: '1.0.0', main: 'index.cjs'})
    );
    writeFileSync(join(pkg, 'index.cjs'), 'module.exports = {fromShared: "yes"};');
    writeFileSync(join(project, 'package.json'), JSON.stringify({name: 'app'}));
    const out = applyExtends(
      {extends: 'acme-yargs-config', local: 1},
      project,
      false,
      shim
    );
    assert.equal(
      out.fromShared,
      'yes',
      'module extends from the project node_modules was silently ignored'
    );
  } finally {
    rmSync(project, {recursive: true, force: true});
  }
});

test('U023-02: relative nested extends inside a module-form base config', () => {
  const dir = tmp();
  try {
    writeFileSync(join(dir, 'base.json'), JSON.stringify({fromBase: 'yes'}));
    writeFileSync(
      join(dir, 'index.cjs'),
      'module.exports = {extends: "./base.json", fromModule: "yes"};'
    );
    let out, err;
    try {
      out = applyExtends({extends: join(dir, 'index.cjs')}, dir, false, shim);
    } catch (e) {
      err = e;
    }
    assert.equal(
      err && err.message,
      undefined,
      'nested relative extends of a module config resolved against a file:// URL'
    );
    assert.equal(out.fromBase, 'yes');
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});

test('U023-03: failed read leaves path in previouslyVisitedConfigs', () => {
  const dir = tmp();
  try {
    assert.throws(() =>
      applyExtends({extends: './base.json'}, dir, false, shim)
    );
    writeFileSync(join(dir, 'base.json'), JSON.stringify({fromBase: 'yes'}));
    let out, err;
    try {
      out = applyExtends({extends: './base.json'}, dir, false, shim);
    } catch (e) {
      err = e;
    }
    assert.equal(
      err && err.message,
      undefined,
      'second call after a failed read reported a false circular extends'
    );
    assert.equal(out.fromBase, 'yes');
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});
