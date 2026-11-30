# Benchmarks and evidence

Claims about bug finders are cheap. This page keeps the evidence apart from the claims and says which is which.

## Reproducible: the seeded-bug example

[`examples/seeded-bugs/`](../examples/seeded-bugs/) has 10 known defects in Python and JavaScript, two of them across a boundary (S9 between a web page and the API it calls, S10 between two Python modules), and an answer key kept outside the scanned folder. Anyone can rerun it with their own agent and model.

- [`sample-run/`](../examples/seeded-bugs/sample-run/): one complete sweep with the `vmd init` defaults, every file the agents received and wrote.
- [`benchmark-0.3/`](../examples/seeded-bugs/benchmark-0.3/): the same example swept three ways at the same time (driver 0.1; driver 0.3 with defaults; driver 0.3 with the finder on a cheap model), with the tokens and cost each agent run reported. All three found 10/10. Routing the finder to Haiku cut its cost from USD 1.23 to 0.06 and the sweep's from 3.39 to 2.00. Every medium and high verdict of the 0.3 runs rests on a test that ran.

**What the seeded example cannot show:** whether the cross-file context and the contract units find defects that a unit-by-unit review misses. On 130 lines every agent reads the whole project, so driver 0.1 found the cross-boundary defects as well. That needs a codebase too large for one agent to read, which is the first open-source benchmark below.

## Self-reported: the private production sweep

The figures in the README (185 confirmed defects in 37,500 changed lines, four cross-review rounds 66 → 14 → 12 → 2) come from a sweep of a private codebase. They are reported in good faith but cannot be checked by you, so treat them as an anecdote, not a benchmark.

## Self-reported: machine load on a large codebase

The fix phase of the same private sweep, 12 lanes in parallel on an 18-core laptop, is described with its figures in [LARGE-PROJECTS.md](LARGE-PROJECTS.md).

## Wanted: open-source benchmarks

The strongest evidence is a defect found by this method, fixed with a failing test, and merged upstream by the maintainers of a public project. The plan:

1. Pick active open-source projects with a test suite and a contribution guide, and only those that welcome external fixes **and whose policy allows reports found with AI tools** (read the project's contributing guide and any AI policy first: Pallets, for example, closes AI-generated issues and pull requests on sight).
2. Run a `standard` or `full` sweep twice: with `--contracts` and the cross-file context, and with both switched off (`context_items: 0` in `.vmd/config.json`, no `--contracts`). Publish the plan, the ledger, the claims, the verdicts (rejected ones included) and `vmd spend` of both, and list the defects only one of them found.
3. For each confirmed defect, check that it is not already reported. Then open an issue, or a pull request with the failing test and the fix, following the project's rules, and say how the defect was found.
4. List every report here with its link and its outcome (merged, declined, duplicate, not a bug), not only the successes.

The first run, on pallets/click, is pre-registered and published in full: every red test the verifiers reported (41 of 41) was run again by the driver and failed as claimed, and nearly every confirmed defect is low severity. Click's maintainers do not accept AI-generated issues or pull requests, so no report will go upstream from that run, and 2 of its 6 strongest candidates had already been reported and rejected. The second run, on yargs, whose policy allows reports found with AI tools when a human checks and writes them, gave 10 distinct medium defects, each reproduced on the latest release; 8 were not on the tracker. The honest summary is still: **the method is proven on a seeded example and on one private codebase; on click it produces driver-checked low-severity findings whose value to the maintainers is not yet known.**

| Project | Level | Lines | Claims | Confirmed | Rejected | Reported upstream | Accepted |
|---|---|---|---|---|---|---|---|
| [pallets/click](../examples/oss-benchmarks/click/RESULTS.md) (a) context | full, 19 riskiest units | 5,910 | 30 | 24 (1 medium, 22 low, 1 info) | 4 | none: Pallets closes AI-generated reports; 2 of 6 candidates already reported and rejected | n/a |
| [pallets/click](../examples/oss-benchmarks/click/RESULTS.md) (b) no context | full, same units | 5,910 | 22 | 20 (low) | 2 | none (same reason) | n/a |
| [yargs/yargs](../examples/oss-benchmarks/yargs/RESULTS.md) (a) context | full, all 23 units | 6,379 | 37 | 33 (6 medium, 24 low, 3 info) | 3 | none yet: 10 distinct medium defects reproduced on 18.2.0, 2 already known upstream, 8 not found on the tracker; the user writes and sends any report | pending |
| [yargs/yargs](../examples/oss-benchmarks/yargs/RESULTS.md) (b) no context | full, same units | 6,379 | 38 | 38 (7 medium, 30 low, 1 info) | 0 | (same candidates) | pending |

Contributions of benchmark runs are welcome: open a pull request that adds a row and links to the published run.
