import yargs from '../../../index.mjs';

const top = yargs(['cmd', '--a', '1', '--b', '2'])
  .exitProcess(false)
  .fail(msg => {
    console.log('fail:', msg);
  })
  .conflicts('a', 'b')
  .command(
    'cmd',
    'desc',
    y => y.conflicts('a', 'c').options({c: {type: 'string'}}),
    () => {}
  );
top.parse();
console.log(
  'conflicting after parse:',
  JSON.stringify(top.getInternalMethods().getValidationInstance().getConflicting())
);
