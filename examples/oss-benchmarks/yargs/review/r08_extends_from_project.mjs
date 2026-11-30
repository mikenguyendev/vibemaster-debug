// a U023-01 / b U023-04: `extends: '<package>'` is resolved from yargs' own location, not the project.
// Reproduces a layout where yargs is not a sibling of the config package (pnpm, a global or linked yargs).
import {mkdtempSync, writeFileSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import yargs from 'yargs';
import {report} from './_check.mjs';
const project = mkdtempSync(join(tmpdir(), 'vmd-project-'));
const pkg = join(project, 'node_modules', 'acme-yargs-config');
mkdirSync(pkg, {recursive: true});
writeFileSync(join(pkg, 'package.json'), JSON.stringify({name: 'acme-yargs-config', version: '1.0.0', main: 'index.json'}));
writeFileSync(join(pkg, 'index.json'), JSON.stringify({color: 'blue'}));
process.chdir(project);
const argv = yargs([]).config({extends: 'acme-yargs-config'}).parse();
report(argv.color !== 'blue', `cwd ${project} has node_modules/acme-yargs-config; color=${JSON.stringify(argv.color)} (expected "blue")`);
