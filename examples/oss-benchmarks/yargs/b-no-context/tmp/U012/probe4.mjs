import yargs from '../../../index.mjs';

const attempt = (label, args, setup) => {
  try {
    const y = yargs(args).exitProcess(false).fail((msg, err) => {
      throw err || new Error('FAIL: ' + msg);
    });
    setup(y);
    const argv = y.parse();
    console.log(label, '=> ok:', JSON.stringify(argv));
  } catch (e) {
    console.log(label, '=> THREW:', e.message.split('\n').join(' | '));
  }
};

// only --json given; --table has a default that is not undefined
attempt('default false on conflicting option, pass only --json', ['--json'], y =>
  y
    .option('json', {type: 'boolean'})
    .option('table', {type: 'boolean', default: false})
    .conflicts('json', 'table')
);
// control: conflicting option has no default
attempt('no default on conflicting option, pass only --json', ['--json'], y =>
  y
    .option('json', {type: 'boolean'})
    .option('table', {type: 'boolean'})
    .conflicts('json', 'table')
);
// both really passed: must still fail
attempt('both passed', ['--json', '--table'], y =>
  y
    .option('json', {type: 'boolean'})
    .option('table', {type: 'boolean', default: false})
    .conflicts('json', 'table')
);
