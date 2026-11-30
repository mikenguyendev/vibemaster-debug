import yargs from '../../../index.mjs';
try {
  const r = yargs(['--foo', '1']).option('foo', null).parse();
  console.log('no throw', r.foo);
} catch (e) {
  console.log('THREW:', e.message);
}
