import yargs from '<bench>/run-b/index.mjs';

const usageOf = y => y.getInternalMethods().getUsageInstance().help();
const pick = text => text.split('\n').filter(l => /run|go/.test(l)).join('\n');

const y = yargs([]).exitProcess(false).scriptName('first').example('$0 run', 'Run it').option('name', {describe: 'Name'});
y.parse([]);
console.log('--- first help:');
console.log(pick(usageOf(y)));
y.scriptName('second');
console.log('--- after scriptName(second):');
console.log(pick(usageOf(y)));

const z = yargs([]).exitProcess(false).scriptName('a').example('$0 go', 'Go');
z.parse([]);
usageOf(z);
z.scriptName('b');
console.log('--- b after help() on a:');
console.log(pick(usageOf(z)));
