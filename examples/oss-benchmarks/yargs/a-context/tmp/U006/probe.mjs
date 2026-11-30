import yargs from '../../../index.mjs';

let ranA = 'NOT RUN';
// Case A: builder object with handler but no `builder` property (valid per CommandBuilderDefinition, where builder is optional)
yargs(['foo']).command('foo', 'desc', {handler: () => { ranA = 'RAN'; }}).parse();
console.log('Case A (handler only in builder object) ->', ranA);

let ranB = 'NOT RUN';
// Case B: same shape, but with a builder present, for comparison
yargs(['foo']).command('foo', 'desc', {builder: y => y, handler: () => { ranB = 'RAN'; }}).parse();
console.log('Case B (builder + handler in builder object) ->', ranB);
