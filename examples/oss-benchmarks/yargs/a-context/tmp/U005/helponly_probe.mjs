import yargs from '../../../index.mjs';

function build(args) {
  const out = [];
  const y = yargs(args)
    .exitProcess(false)
    .fail(msg => out.push(`fail: ${msg}`))
    .command('deploy <env>', 'deploy', () => {}, argv => {
      out.push(`handler env=${argv.env}`);
    });
  return {y, out};
}

// Case A: fresh instance, one parse.
{
  const {y, out} = build(['deploy', 'prod']);
  const argv = y.parseSync(['deploy', 'prod']);
  console.log('A fresh      ->', out.join(' | '), '| argv._=', JSON.stringify(argv._), 'env=', argv.env);
}

// Case B: showHelp() on the same instance first (helpOnly parse), then parse.
{
  const {y, out} = build(['deploy', 'prod']);
  y.showHelp(() => {});
  out.push(`ctx after showHelp=${JSON.stringify(y.getInternalMethods().getContext())}`);
  const argv = y.parseSync(['deploy', 'prod']);
  out.push(`ctx after parse=${JSON.stringify(y.getInternalMethods().getContext())}`);
  console.log('B showHelp+parse ->', out.join(' | '), '| argv._=', JSON.stringify(argv._), 'env=', argv.env);
}
