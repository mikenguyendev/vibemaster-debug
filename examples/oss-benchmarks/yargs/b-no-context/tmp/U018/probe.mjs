import yargs from '../../../index.mjs';

const a = yargs(['cmd', '1', '--', '2'])
  .parserConfiguration({'populate--': true})
  .parse();
console.log('populate-- on, "1" before "--":', JSON.stringify({_: a._, dd: a['--']}), typeof a._[1]);

const b = yargs(['1', '2', '--', '3']).parse();
console.log('default:', JSON.stringify(b._), typeof b._[0]);

const c = yargs(['1', '--', '3'])
  .parserConfiguration({'populate--': true})
  .parse();
console.log('populate-- on, positional before dash:', JSON.stringify({_: c._, dd: c['--']}));
