// b U007-01: the completion script prefixes an absolute .js entry path with './'.
// Usage: node r09_completion_abs_path.mjs <node_modules folder of an install of yargs>
import {mkdtempSync, writeFileSync, mkdirSync, cpSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {report} from './_check.mjs';
const base = mkdtempSync(join(tmpdir(), 'vmd-'));
cpSync(process.argv[2], join(base, 'tool', 'node_modules'), {recursive: true});
const cli = join(base, 'tool', 'cli.js');
writeFileSync(join(base, 'tool', 'package.json'), JSON.stringify({type: 'module'}));
writeFileSync(cli, "import yargs from 'yargs'; import {hideBin} from 'yargs/helpers'; yargs(hideBin(process.argv)).completion().parse();\n");
const cwd = join(base, ...Array(30).fill('d'));  // deep enough that the relative path is longer than the absolute one
mkdirSync(cwd, {recursive: true});
const out = execFileSync(process.execPath, [cli, 'completion'], {cwd, encoding: 'utf8'});
const bad = out.includes('./' + cli);
report(bad, `script mentions ${bad ? '"./' + cli + '"' : 'the entry path without a ./ prefix'}`);
