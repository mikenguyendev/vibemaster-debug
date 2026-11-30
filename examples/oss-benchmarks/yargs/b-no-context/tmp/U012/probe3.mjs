import yargs from '../../../index.mjs';

const attempt = (label, args, setup) => {
  try {
    const y = yargs(args).exitProcess(false).fail((msg, err) => {
      throw err || new Error('FAIL: ' + msg);
    });
    setup(y);
    const argv = y.parse();
    console.log(label, '=> ok, level =', JSON.stringify(argv.level), typeof argv.level);
  } catch (e) {
    console.log(label, '=> THREW:', e.message.split('\n').join(' | '));
  }
};

// choices given as strings, user passes a value that is a valid choice
attempt('string choices, --level 1', ['--level', '1'], y =>
  y.option('level', {choices: ['1', '2', '3']})
);
// same, with an explicit string type (documented workaround)
attempt('string choices + type string, --level 1', ['--level', '1'], y =>
  y.option('level', {choices: ['1', '2', '3'], type: 'string'})
);
// choices given as numbers
attempt('number choices, --level 1', ['--level', '1'], y =>
  y.option('level', {choices: [1, 2, 3]})
);
// non-numeric string choices, control
attempt('string choices, --level a', ['--level', 'a'], y =>
  y.option('level', {choices: ['a', 'b']})
);
