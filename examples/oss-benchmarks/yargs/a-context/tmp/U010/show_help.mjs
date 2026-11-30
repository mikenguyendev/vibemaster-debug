import yargs from '<bench>/run-a/index.mjs';
const y = yargs([]).option('secret', {hidden: true}).option('x', {describe: 'x'});
try { y.showHelp(() => {}); console.log('no throw'); } catch (e) { console.log('ERR', e.message); }
