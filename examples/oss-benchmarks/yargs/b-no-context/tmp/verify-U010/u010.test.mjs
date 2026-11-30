import {test} from 'node:test';
import assert from 'node:assert';
import Yargs from '../../../index.mjs';

test('U010-01 examples follow scriptName changes', () => {
  const y = Yargs([]).scriptName('first').example('$0 run', 'run it').exitProcess(false);
  let out1 = '';
  y.showHelp(s => { out1 = s; });
  y.scriptName('second');
  let out2 = '';
  y.showHelp(s => { out2 = s; });
  assert.ok(out1.includes('first run'), 'first help shows first run');
  assert.ok(out2.includes('second run'),
    'examples kept stale program name after scriptName change: ' + JSON.stringify(out2));
});

test('U010-02 showVersion after version(false)', () => {
  const y = Yargs([]).version(false);
  let printed = 'NOT_CALLED';
  y.showVersion(s => { printed = s; });
  assert.notStrictEqual(String(printed), 'undefined',
    'showVersion printed literal undefined after version(false)');
});
