---
name: vibemaster-debug
description: Line-by-line defect sweep of a codebase with evidence, blind verification, red tests and a machine-checked coverage ledger, so that no line goes unreviewed. Use when the user asks to find bugs across a project, audit or sweep a repository, review every line or every change since a commit, check a pull request thoroughly, or fix a batch of verified defects and cross-review the fixes. Works for any language; runs fully on the user's machine.
---

# VibeMaster Debug

A sweep finds defects in a codebase in four phases: **plan → find → verify → fix**, then **cross-review the fixes until a round finds nothing new**. Every line in scope belongs to exactly one unit, every unit must return a verdict for every one of its line ranges, and a script checks that nothing is missing. This guarantees that every line was reviewed. It does not guarantee that every defect was found; say so whenever you report results.

All state lives in `.vmd/` inside the project. Nothing is sent anywhere except what the user's own agent sends to the user's own model provider.

## Before you start

1. Read [references/rules.md](references/rules.md). Those rules apply to every phase and every helper agent.
2. Find the driver: `scripts/vmd.py` in this skill's folder (Python 3.9+, standard library only). Below, `vmd` means `python3 <skill-folder>/scripts/vmd.py`.
3. Ask the user which **level** they want if they did not say (see [references/levels.md](references/levels.md)): `quick` (changed lines of a PR), `standard` (files changed since a base commit), `full` (every line). Default: `standard` against the main branch, or `full` for a repository without history.

## Phase 1: plan and estimate

```
vmd init
vmd plan --level standard --base origin/main      # or --level full / --level quick --base HEAD~1
vmd estimate
```

`plan` lists the files in scope (it skips generated, vendored and binary files and records why), splits them into units of at most ~400 lines along function boundaries, and writes the coverage ledger. `estimate` prints the number of lines, units and a token estimate.

**Show the estimate to the user and get their go-ahead before Phase 2.** For more than 20 units, first run a pilot of 5 units (`vmd run --role finder --pilot 5`, or do 5 units by hand), report the real cost and the share of rejected claims, then extrapolate.

## Phase 2: find

For each unit, a finder reviews the unit's code and writes `.vmd/out/<unit>.finder.json`.

- **With a headless agent CLI** (parallel, each unit in a fresh context): `vmd run --role finder --agent <name> --jobs 4`. Agent commands are in `.vmd/agents.json` (created by `init`; check them against your CLI's `--help`).
- **Without one** (single-agent mode): `vmd packet U001 --role finder` prints the packet path; read the packet, do exactly what it says, write the output file, then `vmd record U001 --role finder`. Repeat for every unit. If your host can start a subagent with a fresh context, give each packet to one.

Instructions for the finder: [references/finder.md](references/finder.md). Output schema: [references/schemas.md](references/schemas.md).

After all units: `vmd coverage`. It must print `COVERAGE OK`. Any range without a verdict goes back to a finder.

## Phase 3: verify (blind)

`vmd run --role verifier` (or `vmd packet <unit> --role verifier` by hand). The verifier packet holds the claims **without the finder's reasoning** (no trace, no hints). The verifier decides `confirmed`, `rejected` or `needs_owner` from the code alone, and must write a test that fails on the current code for every claim it confirms at medium or high severity. Instructions: [references/verifier.md](references/verifier.md).

Verification must run in a different context from the finding of the same unit: a new subagent, a new headless process, or a new chat. Never verify your own claims in the same context.

Then `vmd merge`. It joins findings and verdicts, marks duplicates across units, and writes `.vmd/findings.json` and `.vmd/REPORT.md`.

## Phase 4: fix (only when the user asks)

Do not change code until the user asks for fixes and says which ones (for example "all high and medium", or a list of ids). Then follow [references/fixer.md](references/fixer.md):

- `vmd lanes` groups the chosen findings into lanes that touch disjoint files. Lanes may run in parallel, each in its own git worktree or copy. Findings that share a file run one after the other in the same lane.
- For each finding: regression test first (it must fail on the old code), smallest root-cause fix, the new test and the module's tests green, then one commit per finding if the user allows commits (otherwise one patch file per finding).
- After each lane, a reviewer in a fresh context checks the lane ([references/reviewer.md](references/reviewer.md)). Must-fix issues go back to the fixer once.
- Regenerate generated files (API schemas, lock files, docs builds) **once, after all lanes are merged**, never inside a lane.

## Phase 5: cross-review until dry

Fixes written in isolation break each other. After merging all lanes, run cross-review rounds over the changes of the last round only (`vmd crossreview --since <commit>` builds the packets): [references/crossreview.md](references/crossreview.md). Each confirmed defect is fixed as in Phase 4, then the next round reviews those fixes. Stop when a round confirms nothing new, or after the number of rounds the user set (default 4). Report every round's numbers.

## Reporting

End with: lines in scope, units, coverage result, claims, confirmed / rejected / needs-owner counts by severity, what was fixed, what was not and why, test results, cost, and the open questions for the user. Never write "no bugs remain" or anything that suggests completeness of defect finding; write "every line in scope was reviewed; N defects were confirmed".
