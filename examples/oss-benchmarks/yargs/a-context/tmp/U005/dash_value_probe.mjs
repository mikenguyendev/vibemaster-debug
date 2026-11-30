import yargs from '../../../index.mjs';

for (const args of [
  ['deploy', '--', '-x'],
  ['deploy', '--', '--weird'],
  ['deploy', '--', '-5'],
  ['deploy', 'prod'],
]) {
  const out = [];
  const y = yargs(args)
    .exitProcess(false)
    .fail(msg => out.push(`fail: ${msg}`))
    .command('deploy <env>', 'deploy', () => {}, argv => {
      out.push(`handler env=${JSON.stringify(argv.env)}`);
    });
  const argv = y.parse(args);
  console.log(JSON.stringify(args), '->', out.join(' | '), '| argv.env=', JSON.stringify(argv.env), '| argv=', JSON.stringify(argv));
}
