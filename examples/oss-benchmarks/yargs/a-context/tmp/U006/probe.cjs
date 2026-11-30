const yargsPath = process.argv[2];
const mod = require(yargsPath);
const yargs = mod.default || mod;
let ran = 'NOT RUN';
const builderDef = {handler: () => { ran = 'RAN'; }};
const parser = yargs(['foo']).command('foo', 'desc', builderDef);
parser.parse();
console.log('handler supplied only via builder object ->', ran);
