import Y from '../../../index.mjs';
const y = Y()
  .exitProcess(false)
  .strict()
  .command('a', 'c', yy => yy.option('foo', {type: 'boolean'}), () => {});
y.getInternalMethods().getLoggerInstance().error = () => {};
try {
  y.parse(['--foo']);
  console.log('fresh: accepted');
} catch (e) {
  console.log('fresh: rejected:', e.message);
}
y.parse(['a']);
try {
  y.parse(['--foo']);
  console.log('after successful parse: accepted');
} catch (e) {
  console.log('after successful parse: rejected:', e.message);
}
