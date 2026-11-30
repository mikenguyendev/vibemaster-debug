import {test} from 'node:test';
import assert from 'node:assert/strict';
import Yargs from '../../../index.mjs';

test('U008-03 completion fn with default done param', async () => {
  const y = Yargs().completion(
    'completion',
    false,
    (current, argv, done = () => {}) => {
      setTimeout(() => done(['build', 'test']), 0);
    }
  );
  const result = await new Promise(res => {
    y.getCompletion([''], (err, list) => res(list));
  });
  assert.deepEqual(
    result,
    ['build', 'test'],
    'U008-03: async completion with default done was treated as sync'
  );
});
