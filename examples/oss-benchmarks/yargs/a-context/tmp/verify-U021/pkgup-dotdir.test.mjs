// U021-02: when the project directory name contains a dot, kPkgUp treats the
// directory as a file (extname('/x/my.app') === '.app') and starts the
// package.json search from its parent.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

const indexUrl = pathToFileURL(resolve('index.mjs')).href;

function runVersionIn(dirName) {
  const base = mkdtempSync(join(tmpdir(), 'u021-'));
  const proj = join(base, dirName);
  mkdirSync(proj);
  writeFileSync(
    join(proj, 'package.json'),
    JSON.stringify({name: 'test-app', version: '9.9.9'})
  );
  const script = `import yargs from ${JSON.stringify(indexUrl)};
yargs(['--version']).version().exitProcess(false).parse();`;
  try {
    return execFileSync(
      process.execPath,
      ['--input-type=module', '-e', script],
      {cwd: proj, encoding: 'utf8'}
    ).trim();
  } finally {
    rmSync(base, {recursive: true, force: true});
  }
}

test('control: project dir without a dot reads its own package.json', () => {
  assert.equal(runVersionIn('myapp'), '9.9.9');
});

test('project dir with a dot reads its own package.json', () => {
  const out = runVersionIn('my.app');
  assert.equal(
    out,
    '9.9.9',
    `--version printed '${out}': package.json of project dir 'my.app' was skipped`
  );
});
