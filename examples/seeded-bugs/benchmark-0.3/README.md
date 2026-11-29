# Benchmark 0.3: before and after, measured

Three sweeps of the same copy of [`../project/`](../project/) (10 seeded defects, 130 lines, 5 files), run at the same time on the same machine with Claude Code 2.1.325 in headless mode, 2 jobs each, `full` level. Tokens and USD are what Claude Code itself reported for each agent run (`--output-format json`), not estimates.

| Run | Driver and set-up | Recall | S9 + S10 (cross-boundary) | Medium/high confirmed with a red test recorded as run | Claims | USD | Wall time |
|---|---|---|---|---|---|---|---|
| [A](A-driver-0.1/) | driver 0.1, every role on the default model (Opus 5.5) | 10/10 | both, by the finders | 0 of 9 (0.1 does not record it, and its example command allowed no test runner) | 13 | 2.73 | 289 s |
| [B](../sample-run/) | driver 0.3, `vmd init` defaults: every role on the default model, contract units on | 10/10 | both, by the finders and the contract unit | 12 of 12 | 15 (13 unique) | 3.39 | 340 s |
| [C](C-cheap-finder/) | driver 0.3, finder routed to `claude-fast` (Haiku 5.5), the rest on the default model | 10/10 | both, by the finders and the contract unit | 10 of 10 | 14 | 2.00 | 333 s |

Cost per role (USD):

| Role | A | B | C |
|---|---|---|---|
| finder | 1.15 | 1.23 | **0.06** |
| contract | (no such role) | 0.26 | 0.25 |
| verifier | 1.58 | 1.90 | 1.68 |
| **total** | **2.73** | **3.39** | **2.00** |

What this shows, and what it does not:

- **Routing the finder to a cheap model cut the finder's cost by 95 % (1.23 to 0.06 USD) and the whole sweep by 41 % against B and 27 % against the 0.1 driver, with the same recall.** The cheap finder read more tokens (1.6 million against 0.9 million) at a far lower price per token. On one small example; measure it on your own code before you rely on it.
- **Contract units cost 0.26 USD here and found S9 a second time,** independently of the finders. On 130 lines that is redundant.
- **Every medium and high verdict of the 0.3 runs rests on a test the verifier ran and saw fail.** The 0.1 run confirmed the same defects by reading only.
- **It does not show that the cross-file context or the contract units find more bugs.** The example is so small that every agent reads the whole project, so the 0.1 driver found the two cross-boundary defects too. That question needs a large codebase, where a unit's agent cannot read everything; see [docs/BENCHMARKS.md](../../../docs/BENCHMARKS.md).
- Token counts include cache reads and writes, billed at different rates by the provider; compare USD.

Each folder holds the plan, the ledger, every packet, every agent output and log, the red tests the verifiers wrote, the merged report, the score and the spend.
