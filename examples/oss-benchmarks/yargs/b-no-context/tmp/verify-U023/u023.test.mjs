import {test} from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import yargs from '../../../index.mjs';

function tmpdir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'u023-'));
}

test('U023-01 async check throw reaches .fail() handler like sync throw', async () => {
  const syncCalls = [];
  try {
    yargs([])
      .exitProcess(false)
      .fail((msg, err) => {
        syncCalls.push(msg);
        throw err || new Error(msg);
      })
      .check(() => {
        throw new Error('boom-sync');
      })
      .parse();
  } catch (_e) {}
  assert.deepStrictEqual(syncCalls, ['boom-sync']);
  const asyncCalls = [];
  try {
    await yargs([])
      .exitProcess(false)
      .fail((msg, err) => {
        asyncCalls.push(msg);
        throw err || new Error(msg);
      })
      .check(async () => {
        throw new Error('boom-async');
      })
      .parse();
  } catch (_e) {}
  assert.strictEqual(
    asyncCalls.length,
    1,
    'async check() rejection skipped the .fail() handler (maybeAsyncResult has no rejection handler)'
  );
});

test('U023-02 config(object) must not mutate caller object', () => {
  const dir = tmpdir();
  fs.writeFileSync(path.join(dir, 'base.json'), JSON.stringify({base: true}));
  const cfg = {extends: './base.json', own: 1};
  const a = yargs([], dir).config(cfg).parse();
  assert.strictEqual(a.base, true);
  const b = yargs([], dir).config(cfg).parse();
  assert.strictEqual(
    b.base,
    true,
    'second config(cfg) lost inherited base.json because extends was deleted from caller object'
  );
});

test('U023-03 circular error leaves stale visited state', () => {
  const dir = tmpdir();
  const a = path.join(dir, 'a.json');
  fs.writeFileSync(a, JSON.stringify({extends: './b.json', a: 1}));
  fs.writeFileSync(
    path.join(dir, 'b.json'),
    JSON.stringify({extends: './a.json', b: 1})
  );
  assert.throws(
    () => yargs([], dir).config({extends: './a.json'}).parse(),
    /Circular/
  );
  fs.writeFileSync(a, JSON.stringify({a: 1}));
  let err = null;
  let argv;
  try {
    argv = yargs([], dir).config({extends: './a.json'}).parse();
  } catch (e) {
    err = e;
  }
  assert.strictEqual(
    err && err.message,
    null,
    'valid extends rejected after an earlier circular error (stale previouslyVisitedConfigs)'
  );
  assert.strictEqual(argv.a, 1);
});

test('U023-04 module extends only in project node_modules is silently ignored', () => {
  const dir = tmpdir();
  const mod = path.join(dir, 'node_modules', 'only-in-project');
  fs.mkdirSync(mod, {recursive: true});
  fs.writeFileSync(
    path.join(mod, 'package.json'),
    JSON.stringify({name: 'only-in-project', main: 'index.js'})
  );
  fs.writeFileSync(
    path.join(mod, 'index.js'),
    'module.exports = {inherited: true};'
  );
  const argv = yargs([], dir)
    .config({extends: 'only-in-project', own: 1})
    .parse();
  assert.strictEqual(argv.own, 1);
  assert.strictEqual(
    argv.inherited,
    true,
    `module extends not resolved from project dir; argv.extends=${argv.extends}`
  );
});

test('U023-05 non-string extends drops sibling keys', () => {
  const argv = yargs([], tmpdir())
    .config({extends: ['./base.json'], foo: 1})
    .parse();
  assert.strictEqual(
    argv.foo,
    1,
    'non-string extends discarded every sibling key in the config object'
  );
});
