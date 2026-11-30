import {test} from 'node:test';
import assert from 'node:assert/strict';
import Yargs from '../../../index.mjs';

test('string choices that look like numbers accept a matching value', () => {
  let failMsg = null;
  const argv = Yargs(['--level', '1'])
    .options({level: {choices: ['1', '2', '3']}})
    .fail(msg => {
      failMsg = msg;
    })
    .parse();
  assert.equal(
    failMsg,
    null,
    `valid string choice '1' rejected by limitedChoices: ${failMsg && failMsg.replace(/\n/g, ' | ')}`
  );
  assert.equal(String(argv.level), '1');
});
