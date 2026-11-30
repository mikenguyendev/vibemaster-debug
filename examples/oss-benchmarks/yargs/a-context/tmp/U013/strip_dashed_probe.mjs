import yargs from '../../../index.mjs';

const messages = [];
yargs(['--fooBar', '1', '--bazQux', '2'])
  .parserConfiguration({'strip-dashed': true})
  .exitProcess(false)
  .options({fooBar: {type: 'string'}, bazQux: {type: 'string'}})
  .conflicts('fooBar', 'bazQux')
  .fail(msg => {
    messages.push(msg);
  })
  .parse();
console.log('camelCase conflicts, messages:', messages.length, messages);

const kebab = [];
yargs(['--foo-bar', '1', '--baz-qux', '2'])
  .parserConfiguration({'strip-dashed': true})
  .exitProcess(false)
  .options({'foo-bar': {type: 'string'}, 'baz-qux': {type: 'string'}})
  .conflicts('foo-bar', 'baz-qux')
  .fail(msg => {
    kebab.push(msg);
  })
  .parse();
console.log('kebab conflicts, messages:', kebab.length, kebab);
