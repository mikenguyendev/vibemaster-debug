import yargs from '../../../index.mjs';

const y = yargs([])
  .exitProcess(false)
  .fail(msg => {
    console.log('fail:', msg);
  })
  .options({a: {type: 'string'}, b: {type: 'string'}, c: {type: 'string'}})
  .conflicts('a', 'b')
  .command(
    'cmd',
    'desc',
    inner => inner.conflicts('a', 'c'),
    () => {}
  );

// First parse runs the command, whose builder declares a/c conflict.
y.parse(['cmd']);
console.log(
  'after cmd:',
  JSON.stringify(y.getInternalMethods().getValidationInstance().getConflicting())
);
// Second parse on the same instance, no command: a and c are not allowed to
// conflict by the parent's declarations, only a and b are.
const argv = y.parse(['--a', '1', '--c', '2']);
console.log('second parse argv:', JSON.stringify(argv));
