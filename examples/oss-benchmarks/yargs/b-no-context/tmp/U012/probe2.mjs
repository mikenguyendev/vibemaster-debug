import yargs from '../../../index.mjs';

// One long-lived yargs instance; a command builder declares a conflict,
// its handler throws, then the same instance parses unrelated arguments.
const y = yargs([])
  .exitProcess(false)
  .command(
    'build',
    'build things',
    b => b.conflicts('a', 'b'),
    () => {
      throw new Error('handler boom');
    }
  );

try {
  y.parse(['build']);
  console.log('first parse: no throw');
} catch (e) {
  console.log('first parse THREW:', e.message);
}

try {
  const argv = y.parse(['--a', '1', '--b', '1']);
  console.log('second parse ok, argv keys:', Object.keys(argv).join(','));
} catch (e) {
  console.log('second parse THREW:', e.message);
}

// Control: same second parse on a fresh instance with no failed run before it.
const fresh = yargs([]).exitProcess(false).command(
  'build',
  'build things',
  b => b.conflicts('a', 'b'),
  () => {}
);
try {
  fresh.parse(['--a', '1', '--b', '1']);
  console.log('control (fresh instance, no prior run): no throw');
} catch (e) {
  console.log('control THREW:', e.message);
}
