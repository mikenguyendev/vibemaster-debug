import {pathToFileURL} from 'node:url';
console.log('file URL pathname for dir with space:', new URL('.', pathToFileURL('/Users/a/my dir/lib/x.ts')).pathname);
const o = {f: globalThis.queueMicrotask};
try {
  o.f(() => console.log('unbound queueMicrotask ok (node)'));
} catch (e) {
  console.log('THREW', e.message);
}
