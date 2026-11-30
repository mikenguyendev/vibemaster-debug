import yargs from '<bench>/run-a/index.mjs';
const dir = new URL('.', import.meta.url).pathname;
for (let i = 1; i <= 3; i++) {
  try {
    yargs(['--x'], dir).config({extends: './bad.json', a: 1}).parse();
    console.log(i, 'no error');
  } catch (e) {
    console.log(i, e.constructor.name, e.message.split('\n')[0]);
  }
}
