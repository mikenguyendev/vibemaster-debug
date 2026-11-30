import {test} from 'node:test';
import assert from 'node:assert/strict';
import yargs from '../../../index.mjs';

function captureWarnings(fn) {
  const orig = console.warn;
  const warnings = [];
  console.warn = (...a) => warnings.push(a.join(' '));
  try {
    fn();
  } finally {
    console.warn = orig;
  }
  return warnings;
}

test('help(undefined, msg) is a typed-valid call and should not warn', () => {
  const w = captureWarnings(() => yargs([]).help(undefined, 'Show help').parse());
  assert.equal(w.length, 0, `help(undefined, msg) printed argsert warning: ${w[0] && w[0].split('\n')[0]}`);
});

test('version(undefined, "1.0.0") should not warn', () => {
  const w = captureWarnings(() => yargs([]).version(undefined, '1.0.0').parse());
  assert.equal(w.length, 0, `version(undefined, ver) printed argsert warning: ${w[0] && w[0].split('\n')[0]}`);
});

test('control: help() and version(false) do not warn', () => {
  const w = captureWarnings(() => yargs([]).help().version(false).parse());
  assert.equal(w.length, 0);
});
