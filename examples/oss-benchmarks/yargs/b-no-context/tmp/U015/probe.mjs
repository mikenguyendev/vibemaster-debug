import yargs from '../../../index.mjs';

function run(label, build) {
  const seen = [];
  build(yargs([]).exitProcess(false).fail((msg, err) => seen.push(msg ?? err?.message)))
    .parse();
  console.log(label, '->', JSON.stringify(seen));
}

const go = y => y.command('go', 'go', () => {}, () => {});

run('B demandCommand(1, "custom msg")', y => go(y.demandCommand(1, 'Need a command here')));
run('C demandCommand(1, 1, "custom msg")', y => go(y.demandCommand(1, 1, 'Need a command here')));
run('D demandCommand(1, 2, "min msg", "max msg") no args', y => go(y.demandCommand(1, 2, 'min msg', 'max msg')));
run('E demandCommand(1) default', y => go(y.demandCommand(1)));
run('F demand(1, "custom via demand")', y => go(y.demand(1, 'custom via demand')));
run('G demand("x", "opt msg") no args', y => y.option('x', {}).demand('x', 'opt msg'));
run('H demand(["x"]) no args', y => y.option('x', {}).demand(['x']));
run('I demandOption("x", "msg") no args', y => y.option('x', {}).demandOption('x', 'msg'));
