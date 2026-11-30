// a U021-02: in a project folder whose name has a dot (my.app), --version does not find its package.json.
// Usage: node r07_dotted_project_dir.mjs <node_modules folder of an install of yargs>
import {mkdtempSync, writeFileSync, cpSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {report} from './_check.mjs';
const modules = process.argv[2];
const root = join(mkdtempSync(join(tmpdir(), 'vmd-')), 'my.app');
mkdirSync(root);
writeFileSync(join(root, 'package.json'), JSON.stringify({name: 'my-app', version: '9.9.9', type: 'module'}));
cpSync(modules, join(root, 'node_modules'), {recursive: true});
writeFileSync(join(root, 'cli.mjs'), "import yargs from 'yargs'; yargs(['--version']).version().parse();\n");
const out = execFileSync(process.execPath, ['cli.mjs'], {cwd: root, encoding: 'utf8'}).trim();
report(out !== '9.9.9', `--version printed ${JSON.stringify(out)} (expected "9.9.9" from ${root}/package.json)`);
