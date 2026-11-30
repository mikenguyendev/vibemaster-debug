// Scratch check for U011: does a group that holds a long alias and its
// canonical key indent that switch twice in the help output?
import Yargs from '<bench>/run-a/index.mjs';

function help(groupKeys) {
  let out = '';
  Yargs(['--help'])
    .option('verbose', {alias: 'v', type: 'boolean', describe: 'verbose'})
    .option('foo', {alias: 'foobar', type: 'string', describe: 'foo desc'})
    .option('baz', {type: 'string', describe: 'baz desc'})
    .group(groupKeys, 'Custom:')
    .exitProcess(false)
    .wrap(100)
    .showHelp(line => (out += line + '\n'));
  return out;
}

console.log('=== group [foo] ===');
console.log(help(['foo']));
console.log('=== group [foo, foobar] ===');
console.log(help(['foo', 'foobar']));
