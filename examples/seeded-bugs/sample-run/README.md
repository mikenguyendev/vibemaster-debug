# Sample run

One complete `full` sweep of [`../project/`](../project/) (10 seeded defects, 130 lines) from a clean state, with the set-up `vmd init` writes: Claude Code 2.1.325 in headless mode, every role on the default model, contract units on, 2 jobs. Published as it came out; machine paths are replaced with `<project>`, `<tmp>` and `<home>`, nothing else was edited. It is run B of the [0.3 benchmark](../benchmark-0.3/).

- Commands: `vmd plan --level full --contracts`, `vmd run --role finder`, `vmd run --role contract`, `vmd coverage`, `vmd run --role verifier`, `vmd run --role verifier2` (nothing to run: every medium and high claim had a red test that ran), `vmd merge`, `vmd score --answers ../answers.json`, `vmd spend`.
- Result: coverage complete (130 of 130 lines), 15 claims (13 after duplicates), 0 rejected, **10/10 seeded defects found**, 2 other confirmed findings. All 12 medium and high verdicts rest on a failing test the verifier ran. **USD 3.39** as reported by the agent, 340 seconds.

| File | What it is |
|---|---|
| `plan.json`, `ledger.json` | the units, the contract unit and the coverage ledger |
| `packets/` | the exact prompts each agent received |
| `out/` | each agent's JSON output |
| `logs/` | each agent's raw output, with its reported tokens and cost |
| `tmp/` | the red tests the verifiers wrote and ran |
| `findings.json`, `REPORT.md` | merged result |
| `score.txt`, `spend.txt`, `spend.jsonl` | recall against the answer key; spend per role and per run |
| `console.txt` | what the commands printed |

Your numbers will differ with another model, agent or version. That is the point of publishing the logs: compare them with yours.
