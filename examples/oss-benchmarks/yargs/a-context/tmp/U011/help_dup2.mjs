// Scratch check for U011, variant 2: short alias grouped with its key, and a
// case where no switch is short (so no indentation pass runs).
import Yargs from '<bench>/run-a/index.mjs';

function help(setup) {
  let out = '';
  const y = Yargs(['--help']).exitProcess(false).wrap(100);
  setup(y);
  y.showHelp(line => (out += line + '\n'));
  return out;
}

console.log('=== short alias: group [verbose, v] ===');
console.log(
  help(y =>
    y
      .option('verbose', {alias: 'v', type: 'boolean', describe: 'verbose'})
      .group(['verbose', 'v'], 'Output:')
  )
);

console.log('=== no short switches: group [foo, foobar], foo has only long alias ===');
console.log(
  help(y =>
    y
      .option('foo', {alias: 'foobar', type: 'string', describe: 'foo desc'})
      .group(['foo', 'foobar'], 'Custom:')
  )
);
