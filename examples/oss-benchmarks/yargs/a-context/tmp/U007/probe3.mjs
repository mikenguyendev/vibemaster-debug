import Y from '../../../index.mjs';

// zsh path: command descriptions are not newline-cleaned, option descriptions are
process.env.SHELL = '/bin/zsh';
const y = Y()
  .command('deploy', 'Deploy the app\nto the server', () => {}, () => {})
  .option('verbose', {describe: 'Verbose\noutput', type: 'boolean'})
  .exitProcess(false);
y.getCompletion([''], (err, c) => console.log('zsh completions:', JSON.stringify(c)));
