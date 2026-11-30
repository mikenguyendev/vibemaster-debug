import yargs from '../../../index.mjs';

function attempt(label, fn) {
  try {
    const r = fn();
    console.log(label, 'ok:', JSON.stringify(r));
  } catch (e) {
    console.log(label, 'threw:', e.message);
  }
}

attempt('alias on "constructor"', () =>
  yargs(['--constructor', 'x']).alias('constructor', 'c').parse()
);
attempt('alias on "apple" (control)', () =>
  yargs(['--apple', 'x']).alias('apple', 'a').parse()
);
attempt('alias on "toString"', () =>
  yargs(['--toString', 'x']).alias('toString', 'ts').parse()
);
attempt('array on "constructor" (control path)', () =>
  yargs(['--constructor', 'x']).array('constructor').parse()
);
