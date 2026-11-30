import y from '../../../index.mjs';

// 1. script path handling: absolute .js entry point outside the cwd
process.env.SHELL = '/bin/bash';
const script = y(['x']).showCompletionScript;
const out = [];
const logs = [];
const inst = y(['x']);
// capture generated script text via the logger
const origLog = console.log;
console.log = (...a) => logs.push(a.join(' '));
inst.showCompletionScript('/usr/lib/node_modules/mytool/cli.js', 'completion');
console.log = origLog;
const line = logs.join('\n').split('\n').find(l => l.includes('cli.js'));
origLog('1. generated script line with app path:', line && line.trim());

// 2. numeric choices (allowed by runtime, though typings say string)
const p2 = y(['x']).option('lvl', {choices: [1, 2, 3]});
p2.getCompletion(['--lvl', ''], (err, c) => origLog('2. completions:', err && err.message, c));

// 3. single-letter boolean with explicit boolean-negation: true
const p3 = y(['x']).option('v', {type: 'boolean'}).parserConfiguration({'boolean-negation': true});
p3.getCompletion(['-'], (err, c) => origLog('3. completions for "-":', err && err.message, c));
