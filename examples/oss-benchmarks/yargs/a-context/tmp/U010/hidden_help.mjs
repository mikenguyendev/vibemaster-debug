import yargs from '<bench>/run-a/index.mjs';

const y = yargs(['--x'])
  .option('secret', {hidden: true, describe: 's'})
  .option('x', {describe: 'x'});
try {
  const h = await y.getHelp();
  console.log('OK before parse, length', h.length);
} catch (e) {
  console.log('ERR before parse:', e.message);
}

const z = yargs(['--x'])
  .option('secret', {hidden: true, describe: 's'})
  .option('x', {describe: 'x'})
  .parse();
console.log('after parse ok');
