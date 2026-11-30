const p = Deno.cwd() + '/package.json';
try {
  // deno shim passes the encoding string as the second argument
  const txt = (Deno.readTextFileSync as any)(p, 'utf8');
  console.log('readTextFileSync with string 2nd arg ok, length', txt.length);
} catch (e) {
  console.log('readTextFileSync THREW', (e as Error).name, (e as Error).message);
}
const shim = {process: {nextTick: globalThis.queueMicrotask}};
try {
  shim.process.nextTick(() => console.log('deno unbound nextTick ok'));
} catch (e) {
  console.log('nextTick THREW', (e as Error).message);
}
const dirUrl = new URL('.', 'file:///Users/a/my%20dir/lib/x.ts').pathname;
console.log('deno __dirname style:', dirUrl);
