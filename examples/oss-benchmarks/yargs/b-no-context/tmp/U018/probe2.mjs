import yargs from '../../../index.mjs';

// Control: ordinary boolean name, declared at top level, then a command with a builder object (kReset runs).
let seen3;
await yargs(['cmd3', '--apple', 'pos'])
  .option('apple', {type: 'boolean'})
  .command('cmd3', 'desc', {}, argv => {
    seen3 = argv;
  })
  .parse();
console.log('control, ordinary boolean name inside command:', JSON.stringify({apple: seen3.apple, _: seen3._}));

// Prototype-named option: same shape.
let seen;
try {
  await yargs(['cmd', '--valueOf', 'pos'])
    .option('valueOf', {type: 'boolean'})
    .command('cmd', 'desc', {}, argv => {
      seen = argv;
    })
    .parse();
  console.log('valueOf boolean inside command:', JSON.stringify({valueOf: seen.valueOf, _: seen._}));
} catch (e) {
  console.log('valueOf case threw:', e.message);
}
