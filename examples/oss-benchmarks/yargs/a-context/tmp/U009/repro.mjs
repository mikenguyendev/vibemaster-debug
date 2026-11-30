import yargs from '../../../index.mjs';

const argv = process.argv.slice(2);
const y = yargs(argv)
  .scriptName('app')
  .command(
    'sub',
    'sub command',
    yy => yy.showHelpOnFail(false, 'SUB-MSG'),
    () => {}
  )
  .option('need', {type: 'string', demandOption: true})
  .strict();
y.parse();
