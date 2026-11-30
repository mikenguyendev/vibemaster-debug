import yargs from '../../../index.mjs';

// Hypothesis A: postProcessPositionals mutates the live alias map of the parent instance.
const root = yargs(['run', 'x', 'y']).command('run <first|f> [second]', 'desc', () => {}, () => {}).exitProcess(false);
const before = JSON.stringify(root.getOptions().alias);
await root.parseAsync();
const after1 = JSON.stringify(root.getOptions().alias);
console.log('alias before:', before);
console.log('alias after parse 1:', after1);

// Hypothesis B: an empty command array is silently ignored.
const empty = yargs(['hello']).command([], 'nothing', () => {}, () => console.log('empty handler ran')).exitProcess(false);
await empty.parseAsync().catch(e => console.log('empty threw:', e.message));
console.log('commands registered for empty array:', JSON.stringify(empty.getCommands ? empty.getCommands() : 'n/a'));
