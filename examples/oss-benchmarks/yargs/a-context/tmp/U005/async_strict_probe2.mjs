import yargs from '../../../index.mjs';

function make(asyncMiddleware) {
  const out = [];
  let y = yargs(['deploy', 'prod', 'extra'])
    .strict()
    .exitProcess(false)
    .fail((msg, err) => out.push(`fail: ${msg}`))
    .command('deploy <env>', 'deploy', () => {}, argv => { out.push(`handler env=${argv.env}`); });
  if (asyncMiddleware) y = y.middleware(async () => {});
  return {y, out};
}

{
  const {y, out} = make(false);
  y.parse(['deploy', 'prod', 'extra']);
  console.log('sync  ->', out.join(' | ') || '(no output)');
}
{
  const {y, out} = make(true);
  Promise.resolve(y.parse(['deploy', 'prod', 'extra'])).then(
    () => console.log('async ->', out.join(' | ') || '(no output)'),
    err => console.log('async rejected ->', String(err && err.message || err), out.join(' | ')));
}
