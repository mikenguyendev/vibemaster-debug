import Y from '../../../index.mjs';

function run(name, build, args) {
  try {
    const y = build(Y());
    y.getCompletion(args, (err, c) => console.log(name, 'OK', JSON.stringify(c), err ? 'err=' + err : ''));
  } catch (e) {
    console.log(name, 'THROW', e.message);
  }
}
run('noalias-option', y => y.option('foo', {type: 'string'}).exitProcess(false), ['--f']);
run('numeric-choices-opt', y => y.option('n', {choices: [1, 2, 3]}).exitProcess(false), ['--n', '']);
run('numeric-choices-pos', y => y.command('$0 <n>', 'x', yy => yy.positional('n', {choices: [1, 2]}), () => {}).exitProcess(false), ['app', '']);
console.log(Y().generateCompletionScript('/opt/$1/app', 'get-yargs-completions').split('\n').slice(0, 3).join('|'));
