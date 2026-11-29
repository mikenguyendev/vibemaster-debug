# Sample run

One complete `full` sweep of [`../project/`](../project/) from a clean state, published as it came out. Machine paths are replaced with `<project>`, `<tmp>` and `<home>`; nothing else was edited.

- Agent: Claude Code 2.1.325 in headless mode (`claude -p`), the command `vmd init` writes, 2 jobs in parallel.
- Commands: `vmd plan --level full --contracts`, `vmd run --role finder`, `vmd coverage`, `vmd run --role verifier`, `vmd run --role verifier2` (nothing to run: every medium and high claim had a red test that ran), `vmd merge`, `vmd score --answers ../answers.json`.
- Result: coverage complete (84 of 84 lines), 12 claims, 12 confirmed, 0 rejected; all 8 seeded defects found (S5 by two claims: over-refund and division by zero); 3 other confirmed findings (`formatPrice` assumes two minor-unit digits, low; concurrent `loadOrders` calls duplicate requests, low; token kept in `localStorage`, info). Read them and decide whether they matter to you. Every medium and high claim has a failing test that the verifier ran and saw fail. 120 seconds of agent time.

| File | What it is |
|---|---|
| `plan.json`, `ledger.json` | the units and the coverage ledger |
| `packets/` | the exact prompts each agent received |
| `out/` | each agent's JSON output |
| `logs/` | each agent's final message |
| `tmp/` | the red tests the verifiers wrote and ran |
| `findings.json`, `REPORT.md` | merged result |
| `score.txt` | recall against the answer key |

Your numbers will differ with another model, agent or version. That is the point of publishing the logs: compare them with yours.
