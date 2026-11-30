import yargs from '<bench>/run-b/index.mjs';

function run(label, build, args) {
  const msgs = [];
  try {
    const y = build(
      yargs(args)
        .exitProcess(false)
        .fail((m, e) => {
          msgs.push(m || (e && e.message));
        })
    );
    const argv = y.parseSync();
    console.log(label, '-> OK', JSON.stringify(argv), msgs.length ? 'fail:' + msgs : '');
  } catch (e) {
    console.log(label, '-> THROW', e.message);
  }
}

// A: kebab conflict, strip-dashed on, both given -> expect failure
run('A strip-dashed both given', y =>
  y.parserConfiguration({'strip-dashed': true})
    .option('foo-bar', {type: 'string'})
    .option('baz-qux', {type: 'string'})
    .conflicts('foo-bar', 'baz-qux'), ['--foo-bar', '1', '--baz-qux', '2']);

// B: same without strip-dashed
run('B no strip both given', y =>
  y.option('foo-bar', {type: 'string'})
    .option('baz-qux', {type: 'string'})
    .conflicts('foo-bar', 'baz-qux'), ['--foo-bar', '1', '--baz-qux', '2']);

// C: strip-dashed, only one given -> expect OK
run('C strip-dashed one given', y =>
  y.parserConfiguration({'strip-dashed': true})
    .option('foo-bar', {type: 'string'})
    .option('baz-qux', {type: 'string'})
    .conflicts('foo-bar', 'baz-qux'), ['--foo-bar', '1']);

// D: default on the conflicting partner, only the other given
run('D default partner', y =>
  y.option('a', {type: 'string', default: 'x'})
    .option('b', {type: 'string'})
    .conflicts('a', 'b'), ['--b', '2']);

// E: strip-dashed, default partner
run('E strip-dashed default partner', y =>
  y.parserConfiguration({'strip-dashed': true})
    .option('foo-bar', {type: 'string', default: 'x'})
    .option('baz-qux', {type: 'string'})
    .conflicts('foo-bar', 'baz-qux'), ['--baz-qux', '2']);

// F: camelCase option declared, kebab given, strip-dashed
run('F camel key kebab given', y =>
  y.parserConfiguration({'strip-dashed': true})
    .option('fooBar', {type: 'string'})
    .option('bazQux', {type: 'string'})
    .conflicts('fooBar', 'bazQux'), ['--foo-bar', '1', '--baz-qux', '2']);

// G: single-arg conflicts (no partner)
run('G no partner', y =>
  y.parserConfiguration({'strip-dashed': true})
    .option('foo-bar', {type: 'string'})
    .conflicts('foo-bar'), ['--foo-bar', '1']);
