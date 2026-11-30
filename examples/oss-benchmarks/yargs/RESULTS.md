# Results: VibeMaster Debug on yargs/yargs

Set-up and counting rules: [PREREGISTRATION.md](PREREGISTRATION.md), committed before the first agent run (`4423026`). Run on 2026-11-29, 15:55 to 16:15 PST, on an 18-core Mac.

## In one paragraph

On all 6,379 lines of yargs' own code (23 units, TypeScript and JavaScript), the sweep confirmed **33 defects with cross-file context (branch a) and 38 without (branch b)**, for USD 8.80 and USD 8.54. **Every red test a verifier reported was run again by the driver and failed as claimed: 23 of 23 in (a), 35 of 35 in (b).** 13 confirmed defects are medium, the rest low or info. After removing duplicates, the two branches give 10 distinct medium defects; each reproduces with a standalone script on `main`, on the latest release 18.2.0 and on 19.0.0-alpha.0. 2 of the 10 are already known upstream (the `coerce` defect in pull request #2550, the `extends` resolution in issue #2628); no report was found for the other 8 ([review/REVIEW-NOTES.md](review/REVIEW-NOTES.md)). Nothing has been sent: the user decides what to report and writes each issue.

## Figures

| | (a) context | (b) no context |
|---|---|---|
| Lines swept (units) | 6,379 (23), all of yargs' own code | 6,379 (23) |
| Coverage | complete (43 of 43 ranges) | complete (43 of 43) |
| Cross-file context entries in packets | 336 (Tree-sitter) | 0 |
| Claims (unique) | 37 (37) | 39 (38) |
| Confirmed: medium / low / info | 6 / 24 / 3 | 7 / 30 / 1 |
| needs_owner | 1 | 0 |
| Rejected | 3 | **0** |
| Red tests reported by verifiers | 23 | 35 |
| Red tests the driver saw fail (`red_observed`) | 23 | 35 |
| Red tests the driver refuted | 0 | 0 |
| Confirmed without a test (all low or info) | 10 | 4 |
| Claims needing a second verifier | 0 | 0 |
| Cost, as the agents reported it | USD 8.80 (finder 1.00, verifier 7.80) | USD 8.54 (finder 0.76, verifier 7.78) |
| Cost per confirmed defect | USD 0.27 | USD 0.22 |
| Confirmed only in this branch (`vmd compare`) | 23 | 28 |

Models: finder `claude-haiku-5-5`, verifier `claude-opus-5-5`. No contract units (yargs has no HTTP routes).

Branch (b)'s verifier rejected nothing and changed no severity; branch (a)'s rejected 3 claims, sent 1 to the owner and lowered 3 severities. With one run per branch it is not possible to say whether that is chance or a sign that the context also helps the verifier's packets (it does not: verifiers get the claims only), so the likeliest reading is run-to-run variation in the verifier.

## The two branches compared

`vmd compare` ([compare.txt](compare.txt)) matched 10 confirmed defects found by both: 7 by fingerprint and 3 by the fallback key. Read by hand:

- of the 3 fallback pairs, 2 are the same defect and **1 is not** (`U023-03` "previouslyVisitedConfigs is not cleared…" in (a) against `U023-02` "config(object) deletes 'extends'…" in (b));
- compare **missed** one shared defect: `U012-01` in both branches (`lib/validation.ts:276`, numeric-looking string choices), same file and line, not matched because the fingerprint's symbol or category differ;
- `vmd merge` in (b) did not mark `U012-02` and `U013-01` as duplicates (two units, the same `conflicts()` defect at `lib/validation.ts:406`, titles too different for the title check).

So the honest count is 10 shared, 23 only in (a), 27 unique defects only in (b). As on click, each branch found many defects the other did not; one run per branch cannot separate the effect of the context from run-to-run variation.

## Where the proof stands

All 58 red tests are in `*/proof/` with the command, both runs' exit codes, the output tail, the test file's SHA-256 and the commit; every one is `red_observed`. The 13 medium defects all rest on a driver-observed red test. The 14 confirmed claims without a test are low or info.

## Deviations from the pre-registration

1. **Agent JSON repaired.** 8 of the 46 finder outputs were invalid JSON: 7 with a trailing comma, 1 (`U010` in (b)) with an invalid escape (`\$` quoted from a regular expression). The driver now repairs both outside the rest of the text (`vmd record`, `repair_json`); the agents' files are kept as `out/*.json.orig`. No claim was changed.
2. **Branch (b) resumed after a crash.** The invalid `U010` output made `vmd run --role verifier` and `vmd merge` stop with a traceback in (b). Both are fixed in the driver (a broken output is now reported and skipped). The snapshot was updated to that driver ([driver-snapshot.sha256](driver-snapshot.sha256), `6739a1b4…`, the pre-registered one plus these two fixes), `U010` was recorded, and the verifier, `prove`, `verifier2`, `merge` and `export` steps of (b) were run again; the verifier ran only for the 5 units with claims that had no verdict yet. Its log is appended to `b-no-context/console.txt`.
3. **Final prove, merge and export** of both branches were run with that same driver.

## What this run cannot show

- Whether the confirmed defects matter to yargs' maintainers; that is decided upstream.
- Recall: nobody knows how many defects yargs holds.
- Whether context helps on average (one run per branch).
- Defects in `yargs-parser`, which does most of the parsing and was not in scope.

## Files

`a-context/` and `b-no-context/` hold each branch's `.vmd/` as the sweep left it (plan, ledger, config, agents, packets, every agent output and log, proofs, the agents' test files under `tmp/`, `findings.json`, `REPORT.md`, `spend.jsonl`, `spend.txt`, `vmd.sarif` (valid against the SARIF 2.1.0 schema), `console.txt`). [review/](review/) has one standalone reproducer per medium defect and the review notes. yargs' source is not copied, apart from short quotes in findings. Machine paths are replaced by `<bench>`, `<agent-tmp>` and `~`.
