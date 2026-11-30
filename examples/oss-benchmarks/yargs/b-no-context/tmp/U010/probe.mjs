import yargs from '<bench>/run-b/index.mjs';
const run = (label, f) => { console.log('== ' + label); try { f(); } catch (e) { console.log('THREW', e.message); } };
run('constructor option', () => yargs(['--help']).scriptName('probe').option('constructor', {type: 'string', describe: 'Ctor name'}).help(false).showHelp('log'));
run('toString option', () => yargs(['--help']).scriptName('probe').option('toString', {describe: 'x'}).help(false).showHelp('log'));
run('showVersion no version', () => yargs([]).scriptName('probe').version(false).showVersion('log'));
