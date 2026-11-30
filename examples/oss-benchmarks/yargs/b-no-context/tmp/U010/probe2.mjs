import yargs from '<bench>/run-b/index.mjs';
const run = (label, f) => { console.log('== ' + label); try { f(); } catch (e) { console.log('THREW', e.message); } };
run('plain option baseline', () => yargs([]).scriptName('probe').option('name', {type: 'string', describe: 'Name'}).showHelp('log'));
run('constructor option demanded', () => yargs([]).scriptName('probe').option('constructor', {type: 'string', describe: 'Ctor name'}).showHelp('log'));
run('constructor option + default', () => yargs([]).scriptName('probe').option('constructor', {type: 'string', describe: 'Ctor name', default: 'x'}).showHelp('log'));
