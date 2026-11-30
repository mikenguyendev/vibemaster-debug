import yargs from '<bench>/run-b/index.mjs';

const run = (label, args) =>
  new Promise(resolve => {
    yargs(args)
      .command('known', 'a command', () => {}, () => {})
      .strictCommands()
      .strictOptions()
      .exitProcess(false)
      .parse(args, (err, argv, output) => {
        console.log(label, '=> err:', err && err.message, '| name:', err && err.name);
        resolve();
      });
  });

await run('unknown cmd only ', ['bogus']);
await run('unknown cmd + opt', ['bogus', '--nope']);
await run('unknown opt only ', ['known', '--nope']);
