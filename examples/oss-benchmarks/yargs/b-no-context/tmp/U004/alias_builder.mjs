import yargs from '../../../index.mjs';

const ran = [];

const p1 = yargs(['foo', '--n', '3'])
  .command(['foo', 'f'], 'desc', {
    builder: y => y.option('n', {type: 'number'}),
    handler: argv => {
      ran.push(['alias-array handler', argv.n]);
    },
  })
  .exitProcess(false);
await p1.parseAsync();
console.log('alias-array result:', JSON.stringify(ran));

const p2 = yargs(['foo', '--n', '3'])
  .command('foo', 'desc', {
    builder: y => y.option('n', {type: 'number'}),
    handler: argv => {
      ran.push(['single-string handler', argv.n]);
    },
  })
  .exitProcess(false);
await p2.parseAsync();
console.log('single-string result:', JSON.stringify(ran));
