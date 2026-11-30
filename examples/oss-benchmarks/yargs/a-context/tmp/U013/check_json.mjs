import {readFileSync} from 'node:fs';

const data = JSON.parse(readFileSync('.vmd/out/U013.finder.json', 'utf8'));
console.log('valid json; findings:', data.findings.length, 'coverage:', data.coverage.length);
