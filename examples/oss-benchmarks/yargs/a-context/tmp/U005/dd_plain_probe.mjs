import yargs from '../../../index.mjs';

const cases = [['deploy', '--', 'prod'], ['deploy', 'prod', '--', 'x']];
for (const args of cases) {
  const out = [];
  const y = yargs(args).exitProcess(false).fail(msg => out.push('fail: ' + msg))
    .command('deploy <env>', 'deploy', () => {}, a => { out.push('handler env=' + JSON.stringify(a.env)); });
  const argv = y.parse(args);
  console.log(JSON.stringify(args), '->', out.join(' | '), '| argv=', JSON.stringify(argv));
}
