# Pre-registration: VibeMaster Debug on pallets/click

Written and committed **before any agent run**, so the setup and the counting rules cannot be chosen after the results are known. Any deviation from this file is listed in `RESULTS.md` under "Deviations".

## Project

- Repository: https://github.com/pallets/click (BSD-3-Clause)
- Commit: `08b803cf32ceb2ae6a772c62d5da42757a897d44` (2026-11-16, "Python 3.11 cleanups (#3921)")
- Why click: active, pure Python, its test suite runs offline (2,627 passed at this commit on Python 3.11), and Pallets takes pull requests from outside contributors.
- Scope: `src/*` only (17 files, 12,823 lines). Tests, docs and examples are not swept.

## Setup

- Driver: VibeMaster Debug at the working state of 0.6 W1 (`vmd prove` present), from this repository. The driver runs on Python 3.11 (one click file needs it to parse).
- Level `full`, `--budget-lines 6000`: the 19 riskiest units (5,910 lines) are swept; the other 22 units (6,913 lines) are recorded as deferred and reported as NOT REVIEWED. Both branches sweep the same 19 units (checked: same ids and ranges).
- Agents: Claude Code headless (`claude -p`, `.vmd/agents.json` from `vmd init`). Finder: `claude-fast` (Haiku). Contract, verifier, verifier2: `claude` (the CLI's default model, recorded in `spend.jsonl`).
- Tests run with a project virtualenv (Python 3.11, `pytest` and click installed in editable mode) first on `PATH`.

## Two branches

| Branch | Cross-file context | Contract units |
|---|---|---|
| (a) | default (`context_items: 30`) | `--contracts` |
| (b) | `context_items: 0` | none |

## Order of steps, both branches

1. `vmd run --role finder`, then (a) only `vmd run --role contract` if any contract unit exists.
2. `vmd run --role verifier`.
3. `vmd prove --all` (driver re-runs every red test, `proof: driver`).
4. `vmd run --role verifier2` for claims confirmed at medium or high without a driver-observed red test.
5. `vmd merge`, `vmd spend`, then `vmd compare a/findings.json b/findings.json`.

No fix phase, no cross-review rounds.

## Cost cap

USD 50 in total, USD 25 per branch, passed as `--max-cost 25` to every run of that branch (the cap counts the whole sweep of the branch). A run stopped by the cap leaves its units without a verdict; that is reported as incomplete coverage, not hidden.

## Counting rules

- **Confirmed**: verdict `confirmed` after `vmd merge` in `proof: driver` mode (a medium or high claim needs a red test the driver saw fail, or evidence that a second blind verifier also confirmed). Duplicates are counted once.
- Every claim is published, rejected and disputed ones included.
- Published figures: lines in scope, claims, confirmed / disputed / rejected / needs_owner by severity, red tests reported, red tests the driver observed, red tests the driver refuted, cost per confirmed defect, defects found by only one branch (`vmd compare`).
- Upstream: for each confirmed defect, the tracker is searched for duplicates and a report is drafted (issue or pull request with the failing test). **Nothing is sent upstream without the user's approval of that report.** Status of each report is tracked in `docs/BENCHMARKS.md`: drafted, sent, merged, declined, duplicate, not a bug.
- A negative or mixed result (few defects, or branch (a) no better than (b)) is published the same way.

## What is published

Plan, ledger, every agent output, packets, logs, proofs, test files from `.vmd/tmp/`, `findings.json`, `REPORT.md`, `vmd spend`, and the compare result. Click's source is not copied, apart from short quotes in findings.
