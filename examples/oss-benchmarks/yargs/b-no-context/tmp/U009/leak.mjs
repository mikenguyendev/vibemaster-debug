// Scenario: a subcommand builder turns off help-on-fail; does that leak to a
// later top-level parse on the same yargs instance?
const {default: yargs} = await import(process.argv[2]);
const y = yargs([])
  .command('sub', 'sub cmd', yy => yy.showHelpOnFail(false), () => {})
  .option('req', {demandOption: true, type: 'string'})
  .exitProcess(false);
try { y.parse(['sub', '--req', 'x']); } catch (e) { console.log('parse1 threw', e.message); }
console.log('--- parse 2: top-level, missing --req (help expected if not leaked) ---');
try { y.parse([]); } catch (e) { console.log('parse2 threw:', e.message); }
console.log('--- control: fresh instance, same top-level parse ---');
try { yargs([]).option('req', {demandOption: true, type: 'string'}).exitProcess(false).parse([]); } catch (e) { console.log('control threw:', e.message); }
