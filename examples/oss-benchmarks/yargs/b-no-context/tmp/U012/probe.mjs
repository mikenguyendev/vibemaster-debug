import yargs from '../../../index.mjs';

const tryIt = (label, fn) => {
  try {
    console.log(label, '=>', JSON.stringify(fn()));
  } catch (e) {
    console.log(label, 'THREW', e.constructor.name, e.message);
  }
};

const run = (args, setup) => {
  const y = yargs(args)
    .exitProcess(false)
    .fail((msg, err) => {
      throw err || new Error('FAIL: ' + msg);
    });
  setup(y);
  return y.parse();
};

tryIt('toString flag, conflicts configured', () =>
  run(['--toString', 'x'], y => y.conflicts('a', 'b')).toString
);
tryIt('constructor flag, conflicts configured', () =>
  run(['--constructor', 'x'], y => y.conflicts('a', 'b')).constructor
);
tryIt('hasOwnProperty flag, nothing configured', () =>
  run(['--hasOwnProperty', 'x'], () => {}).hasOwnProperty
);
tryIt('two failed implications', () =>
  run(['--a', '1', '--c', '1'], y => y.implies('a', 'b').implies('c', 'd'))
);
tryIt('two failed conflicts', () =>
  run(['--a', '1', '--b', '1', '--c', '1', '--d', '1'], y =>
    y.conflicts('a', 'b').conflicts('c', 'd')
  )
);
