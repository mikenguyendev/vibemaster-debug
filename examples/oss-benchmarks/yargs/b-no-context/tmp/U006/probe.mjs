import yargs from '<bench>/run-b/index.mjs';
// Simulate: an npm-installed CLI whose bin file is an absolute .js path,
// invoked from a directory that is not an ancestor of it.
process.argv = ['/usr/local/bin/node', '~/fake-prefix/lib/node_modules/app/bin/cli.js', 'completion'];
console.log('$0 seen by yargs:', yargs([]).$0);
yargs([]).completion('completion').showCompletionScript();
