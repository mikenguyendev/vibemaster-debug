import {levenshtein} from '../../../build/lib/utils/levenshtein.js';

console.log(JSON.stringify({
  kitten: levenshtein('kitten', 'sitting'), // expect 3
  swap: levenshtein('ab', 'ba'), // expect 1 (transposition)
  empty: levenshtein('', 'abc'), // expect 3
  same: levenshtein('yargs', 'yargs'), // expect 0
  caseOnly: levenshtein('Help', 'help'), // expect 1
}));
