import {argsert} from '../../../build/lib/argsert.js';

const cases = [
  ['explicit undefined in middle optional', () => argsert('[string] [string]', [undefined, 'x'], 2)],
  ['trailing undefined, no length', () => argsert('[string] [string]', ['a', undefined])],
  ['wrong type demanded', () => argsert('<string>', [1], 1)],
  ['missing demanded, length given', () => argsert('<string> <string>', ['a'], 2)],
  ['too many', () => argsert('<string>', ['a', 'b'], 2)],
  ['length 0 but one arg', () => argsert('<string>', ['a'], 0)],
  ['null arg for object', () => argsert('<object>', [null], 1)],
  ['callerArguments undefined', () => argsert('[string]', undefined)],
  ['demanded undefined, length from arguments.length', () => argsert('<string> [number]', [undefined, 3], 2)],
];

for (const [name, fn] of cases) {
  const warns = [];
  const orig = console.warn;
  console.warn = (m) => warns.push(String(m).split('\n')[0]);
  try {
    fn();
  } catch (e) {
    warns.push('THREW: ' + e.message);
  } finally {
    console.warn = orig;
  }
  console.log(name, '=>', warns.length ? warns : 'no warning');
}
