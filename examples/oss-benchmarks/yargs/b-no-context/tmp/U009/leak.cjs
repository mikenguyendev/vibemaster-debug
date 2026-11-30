const path = process.argv[2];
const yargs = require(path);
// Scenario: a subcommand builder turns off help-on-fail; does that leak to the
// top-level parse that runs afterwards on the same instance?
const y = yargs([])
  .command('sub', 'sub cmd', yy => yy.showHelpOnFail(false), () => {})
  .option('req', {demandOption: true, type: 'string'})
  .exitProcess(false);
const r1 = y.parse(['sub']);
console.log('parse 1 done, parsed argv:', JSON.stringify(r1.argv && r1.argv._));
console.log('--- parse 2 (top-level, missing --req) ---');
y.parse([]);
