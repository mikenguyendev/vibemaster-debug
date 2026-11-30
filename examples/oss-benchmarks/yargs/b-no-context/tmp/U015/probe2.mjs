import yargs from '../../../index.mjs';

function run(label, build) {
  const seen = [];
  try {
    build(yargs([]).exitProcess(false).fail((msg, err) => seen.push(msg ?? err?.message)))
      .parse();
  } catch (e) {
    seen.push('THROW: ' + e.message.split('\n')[0]);
  }
  console.log(label, '->', JSON.stringify(seen));
}

const go = y => y.command('go', 'go', () => {}, () => {});

run('J demand("x", undefined, "opt msg")', y => y.option('x', {}).demand('x', undefined, 'opt msg'));
run('K demand(1, undefined, "need cmd")', y => go(y.demand(1, undefined, 'need cmd')));
run('L demandCommand(1, undefined, "need cmd")', y => go(y.demandCommand(1, undefined, 'need cmd')));
