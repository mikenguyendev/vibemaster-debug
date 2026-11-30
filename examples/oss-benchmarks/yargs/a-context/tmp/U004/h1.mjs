import yargs from '<bench>/run-a/index.mjs';

const calls = [];
yargs([])
  .command('null', 'named null', {}, () => calls.push('null-cmd'))
  .command('*', 'default', {}, () => calls.push('default-cmd'))
  .parse();
console.log('no-arg ->', calls);

const c2 = [];
yargs(['constructor'])
  .command('*', 'default', {}, () => c2.push('default'))
  .command('serve', 'serve', {}, () => c2.push('serve'))
  .parse();
console.log('constructor arg ->', c2);
