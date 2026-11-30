import yargs from '../../../index.mjs';

function make(asyncMiddleware) {
  const out = [];
  let y = yargs(['deploy', 'prod'])
    .strict()
    .exitProcess(false)
    .fail(msg => out.push(`fail: ${msg}`))
    .command('deploy <env>', 'deploy', () => {}, argv => {
      out.push(`handler env=${argv.env}`);
    });
  if (asyncMiddleware) {
    y = y.middleware(async () => {});
  }
  return {y, out};
}

// Sync middleware: validation runs before the command context is popped.
{
  const {y, out} = make(false);
  const argv = y.parse(['deploy', 'prod']);
  console.log('sync  ->', out.join(' | ') || '(no output)', '| argv._=', JSON.stringify(argv._));
}

// Async middleware: validation runs after the command context was popped.
{
  const {y, out} = make(true);
  const p = y.parse(['deploy', 'prod']);
  Promise.resolve(p).then(argv => {
    console.log('async ->', out.join(' | ') || '(no output)', '| argv._=', JSON.stringify(argv._));
  }, err => console.log('async rejected ->', err));
}
