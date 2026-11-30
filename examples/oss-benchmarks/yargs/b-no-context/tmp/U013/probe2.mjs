import yargs from '<bench>/run-b/index.mjs';

// H: conflicts() declared inside a middleware during parse 1; does it leak into parse 2?
{
  const msgs = [];
  const y = yargs([])
    .exitProcess(false)
    .fail((m, e) => msgs.push(m || (e && e.message)))
    .option('a', {type: 'string'})
    .option('b', {type: 'string'})
    .middleware(argv => {
      if (argv.setup) y.conflicts('a', 'b');
      return argv;
    }, true);
  const r1 = y.parseSync(['--setup', '--a', '1', '--b', '2']);
  console.log('H parse1 (setup)', JSON.stringify(r1), msgs);
  msgs.length = 0;
  const r2 = y.parseSync(['--a', '1', '--b', '2']);
  console.log('H parse2 (no setup)', JSON.stringify(r2), msgs);
}

// I: camelCase option under strip-dashed, both given: duplicate fail() calls?
{
  const msgs = [];
  yargs(['--foo-bar', '1', '--baz-qux', '2'])
    .exitProcess(false)
    .fail((m, e) => msgs.push(m || (e && e.message)))
    .parserConfiguration({'strip-dashed': true})
    .option('fooBar', {type: 'string'})
    .option('bazQux', {type: 'string'})
    .conflicts('fooBar', 'bazQux')
    .parseSync();
  console.log('I messages count', msgs.length, msgs);
}
