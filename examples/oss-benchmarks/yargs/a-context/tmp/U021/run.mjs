// Scratch check for U021: chdir into a fixture dir, then load yargs (esm shim).
// The esm shim sets mainFilename to process.cwd() when yargs is not under node_modules.
process.chdir(process.argv[2]);
const {default: yargs} = await import(
  '<bench>/run-a/index.mjs'
);
const path = await import('node:path');
console.log('cwd:', process.cwd(), '| extname(cwd):', JSON.stringify(path.extname(process.cwd())));
yargs(['--version']).exitProcess(false).version().parse();
