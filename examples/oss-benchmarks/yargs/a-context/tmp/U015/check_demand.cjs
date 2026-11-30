const yargs = require('../../../build/index.cjs');

function run(label, build) {
  let out = '';
  try {
    const y = build(yargs([]));
    y.parse([], (err, argv, output) => {
      console.log(label, '| err:', err ? err.message : null, '| output:', output ? output.split('\n')[0] : null);
    });
  } catch (e) {
    console.log(label, 'threw', e.message);
  }
}

run('A demandCommand(1, undefined, MSG)', y =>
  y.demandCommand(1, undefined, 'CUSTOM MSG').command('a', '', () => {}).fail(false).strict(false)
);
run('B demandCommand(1, MSG)', y =>
  y.demandCommand(1, 'WORDS MSG').command('a', '', () => {}).fail(false).strict(false)
);
run('C demandCommand(1, undefined, MSG, MAXMSG)', y =>
  y.demandCommand(1, undefined, 'CUSTOM MSG 2', 'MAX').command('a', '', () => {}).fail(false).strict(false)
);
