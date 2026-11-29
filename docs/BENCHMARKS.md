# Benchmarks and evidence

Claims about bug finders are cheap. This page keeps the evidence apart from the claims and says which is which.

## Reproducible: the seeded-bug example

[`examples/seeded-bugs/`](../examples/seeded-bugs/) has 8 known defects in Python and JavaScript and an answer key kept outside the scanned folder. Anyone can rerun it with their own agent and model. The logs of our runs are in [`examples/seeded-bugs/sample-run/`](../examples/seeded-bugs/sample-run/): plan, ledger, every finder and verifier output, the report and the score.

## Self-reported: the private production sweep

The figures in the README (185 confirmed defects in 37,500 changed lines, four cross-review rounds 66 → 14 → 12 → 2) come from a sweep of a private codebase. They are reported in good faith but cannot be checked by you, so treat them as an anecdote, not a benchmark.

## Wanted: open-source benchmarks

The strongest evidence is a defect found by this method, fixed with a failing test, and merged upstream by the maintainers of a public project. The plan:

1. Pick active open-source projects with a test suite and a contribution guide, and only those that welcome external fixes.
2. Run a `standard` or `full` sweep. Publish the plan, the ledger, the claims and the verdicts, rejected ones included.
3. For each confirmed defect, check that it is not already reported. Then open an issue, or a pull request with the failing test and the fix, following the project's rules, and say how the defect was found.
4. List every report here with its link and its outcome (merged, declined, duplicate, not a bug), not only the successes.

Until that list exists, the honest summary is: **the method is proven on a seeded example and on one private codebase.**

| Project | Level | Lines | Claims | Confirmed | Rejected | Reported upstream | Accepted |
|---|---|---|---|---|---|---|---|
| (none yet) | | | | | | | |

Contributions of benchmark runs are welcome: open a pull request that adds a row and links to the published run.
