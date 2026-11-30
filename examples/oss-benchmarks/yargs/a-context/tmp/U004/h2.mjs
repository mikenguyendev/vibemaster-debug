import yargs from '<bench>/run-a/index.mjs';

// Sync builder that returns a different yargs instance than the one it was given.
const seen = [];
yargs(['serve', '--port', '8080'])
  .command('serve', 'serve', (y) => {
    y.option('host', {default: 'h'});
    return yargs([]).option('port', {type: 'number', default: 1});
  }, argv => seen.push({port: argv.port, host: argv.host}))
  .parse();
console.log('sync builder returns other instance ->', seen);

const seen2 = [];
yargs(['serve', '--port', '8080'])
  .command('serve', 'serve', async (y) => {
    return yargs([]).option('port', {type: 'number', default: 1});
  }, argv => seen2.push({port: argv.port}))
  .parse();
setTimeout(() => console.log('async builder returns other instance ->', seen2), 50);
