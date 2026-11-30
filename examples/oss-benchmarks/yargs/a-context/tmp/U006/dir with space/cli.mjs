import yargs from '../../../../index.mjs';
yargs(process.argv.slice(2)).scriptName('cli').completion('completion', 'gen').parse();
