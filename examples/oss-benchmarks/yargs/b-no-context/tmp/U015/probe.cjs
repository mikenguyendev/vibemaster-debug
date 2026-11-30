const path = process.argv[2];
const mod = require(path);
const y = mod.default || mod;
const a = y(['x'])
  .exitProcess(false)
  .demandCommand(1, undefined, 'Need a command here')
  .command('go', 'go', () => {}, () => {})
  .fail(msg => console.log('MSG (max undefined, minMsg 3rd arg):', JSON.stringify(msg)));
a.parse();
const b = y(['x'])
  .exitProcess(false)
  .demandCommand(1, 'Need a command here (max-position string)')
  .command('go', 'go', () => {}, () => {})
  .fail(msg => console.log('MSG (string in max position):', JSON.stringify(msg)));
b.parse();
const c = y(['x'])
  .exitProcess(false)
  .demandCommand(1, 1, 'Need a command here (explicit max)')
  .command('go', 'go', () => {}, () => {})
  .fail(msg => console.log('MSG (explicit max 1):', JSON.stringify(msg)));
c.parse();
