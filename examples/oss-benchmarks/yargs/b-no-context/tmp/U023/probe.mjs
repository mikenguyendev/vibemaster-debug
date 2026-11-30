import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import yargs from '../../../index.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'u023-'));
const w = (rel, obj) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), {recursive: true});
  fs.writeFileSync(path.join(root, rel), JSON.stringify(obj));
};

// P1: caller object reused across two parser instances
w('base.json', {base: true});
const cfg = {extends: './base.json', own: 1};
const a1 = yargs([], root).config(cfg).parse();
const a2 = yargs([], root).config(cfg).parse();
console.log('P1 first  base:', a1.base, 'own:', a1.own);
console.log('P1 second base:', a2.base, 'own:', a2.own, 'cfg.extends after:', cfg.extends);

// P2: circular error leaves module-level state behind
w('a.json', {extends: './b.json', x: 1});
w('b.json', {extends: './a.json', y: 1});
try {
  yargs([], root).config({extends: './a.json'}).parse();
  console.log('P2 no error (unexpected)');
} catch (e) {
  console.log('P2 first:', e.message);
}
w('a.json', {x: 2}); // user fixes a.json
try {
  const r = yargs([], root).config({extends: './a.json'}).parse();
  console.log('P2 retry ok, x =', r.x);
} catch (e) {
  console.log('P2 retry FAILS:', e.message);
}

// P3: async check rejection vs sync throw
const run = f =>
  new Promise(resolve => {
    const msgs = [];
    const y = yargs(['--n', '1'], root)
      .exitProcess(false)
      .fail((msg, err) => msgs.push(msg || (err && err.message)))
      .check(f);
    let r;
    try {
      r = y.parse();
    } catch (e) {
      return resolve({thrown: e.message, msgs});
    }
    Promise.resolve(r).then(
      () => resolve({ok: true, msgs}),
      e => resolve({rejected: e.message, msgs})
    );
  });
console.log('P3 sync throw :', JSON.stringify(await run(() => { throw new Error('boom-sync'); })));
console.log('P3 async throw:', JSON.stringify(await run(async () => { throw new Error('boom-async'); })));

// P4: non-string extends
const r4 = yargs([], root).config({extends: ['base.json'], foo: 1}).parse();
console.log('P4 keys:', Object.keys(r4).join(','), 'foo:', r4.foo);

// P5: module extends resolved from the yargs install, not from the project
fs.mkdirSync(path.join(root, 'node_modules/only-in-project'), {recursive: true});
fs.writeFileSync(path.join(root, 'node_modules/only-in-project/index.json'), JSON.stringify({fromModule: true}));
fs.writeFileSync(path.join(root, 'node_modules/only-in-project/package.json'), JSON.stringify({name: 'only-in-project', main: 'index.json'}));
const r5 = yargs([], root).config({extends: 'only-in-project', own: 2}).parse();
console.log('P5 fromModule:', r5.fromModule, 'own:', r5.own, 'extends key:', r5.extends);
