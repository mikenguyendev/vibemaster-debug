---
name: vibemaster-debug
description: Line-by-line defect sweep of a codebase with evidence, blind verification, failing tests or proof for each bug, and a machine-checked coverage ledger, so that no line in scope goes unreviewed. Use when the user asks to find bugs across a project, audit or sweep a repository, review every line or every change since a commit, check a pull request thoroughly, check that services or a frontend and a backend agree, or fix a batch of verified defects and cross-review the fixes. On request it also draws a map of the project (modules, dependencies, API calls, external systems, defects) from what the sweep learned. Works for any language; runs fully on the user's machine.
---

# VibeMaster Debug

A sweep finds defects in a codebase in four phases: **plan → find → verify → fix**, then **cross-review the fixes until a round finds nothing new**. Every line in scope belongs to exactly one unit, every unit must return a verdict for every one of its line ranges, and a script checks that nothing is missing. This guarantees that every planned line was reviewed. It does not guarantee that every defect was found; say so whenever you report results.

All state lives in `.vmd/` inside the project. Nothing is sent anywhere except what the user's own agent sends to the user's own model provider.

## Before you start

1. Read [references/rules.md](references/rules.md). Those rules apply to every phase and every helper agent.
2. Find the driver: `scripts/vmd.py` in this skill's folder (Python 3.9+, standard library only). Below, `vmd` means `python3 <skill-folder>/scripts/vmd.py`.
3. Ask the user which **level** they want if they did not say (see [references/levels.md](references/levels.md)):
   - `quick`: the changed lines of a PR;
   - `standard`: the files changed since a base commit;
   - `full`: every line.

   Default: `standard` against the main branch, or `full` for a repository without history. Ask about a **budget** if the code is large.

## Phase 1: plan and estimate

```
vmd init
vmd plan --level standard --base origin/main --contracts     # add --budget-lines N to sweep the riskiest units first
vmd estimate --price finder=<usd per M tokens>,verifier=<usd per M tokens>
```

`plan` does four things:
- lists the files in scope; it skips generated, vendored and binary files and records why;
- splits them into units of at most ~400 lines along function boundaries, and writes the coverage ledger;
- for each unit, records the **cross-file context**: the definitions it uses from other files, and the other files that use what it defines;
- with `--contracts`, adds **contract units**: each API path prefix with its server routes and client calls, and each spec file (OpenAPI, proto, GraphQL).

With `--budget-lines`, only the riskiest units are planned. Risk is ranked by how often a file changes and how many risky constructs it holds. The rest is recorded as `deferred`, which means *not reviewed*.

**Show the estimate to the user and get their go-ahead before Phase 2.** For more than 20 units, first run a pilot of 5 units (`vmd run --role finder --pilot 5`, or do 5 units by hand). Report the real cost and the share of rejected claims, then extrapolate.

If the user gives a budget, pass it to every run as a hard cap: `vmd run ... --max-cost <usd>` (or `--max-tokens N`). At the end, show `vmd spend`: the tokens and cost the agents reported.

Cost control: `.vmd/agents.json` maps each role to an agent command (`roles`), so cheap passes can run on a cheaper model and precision work (verifier, verifier2, fixer) on a strong one. Measure the cheaper model's recall on the seeded-bug example before you trust it.

## Phase 2: find

For each unit, a finder reviews the unit's code and writes `.vmd/out/<unit>.finder.json`. For each contract unit, a contract reviewer writes `.vmd/out/<id>.contract.json` ([references/contract.md](references/contract.md)).

- **With a headless agent CLI** (parallel, each unit in a fresh context): `vmd run --role finder`, then `vmd run --role contract`. Without `--jobs`, the number of runs at a time follows the machine's cores and the role. The agent for each role comes from `roles` in `.vmd/agents.json`; check the commands against your CLI's `--help`.
- **Without one** (single-agent mode): `vmd packet U001 --role finder` prints the packet path. Read the packet, do exactly what it says, write the output file, then run `vmd record U001 --role finder`. Repeat for every unit. If your host can start a subagent with a fresh context, give each packet to one.

Instructions for the finder: [references/finder.md](references/finder.md). Output schema: [references/schemas.md](references/schemas.md).

After all units, run `vmd coverage`. It must print `COVERAGE OK`. Any range without a verdict goes back to a finder. Deferred ranges are listed as NOT REVIEWED.

## Phase 3: verify (blind)

Run `vmd run --role verifier` (or `vmd packet <unit> --role verifier` by hand). The verifier packet holds the claims **without the finder's reasoning** (no trace, no hints). The verifier decides `confirmed`, `rejected` or `needs_owner` from the code alone. Instructions: [references/verifier.md](references/verifier.md).

Proof for medium and high claims is either of two things:
- a **failing test** on the current code;
- when an isolated test cannot show the defect (a race, a queue, a third-party service, native UI, infrastructure), **evidence** of kind `poc`, `trace` or `static`, with the reason no test is possible and the reproduction.

**Then let the driver check every red test: `vmd prove --all`.** It runs each test again itself, without a shell and only through the usual test runners, on committed code (it refuses a dirty tree unless `--allow-dirty`), twice, and records the exit code, the output and the test file's hash in `.vmd/proof/`. A red test counts only if it fails both times and the output holds the assertion the verifier quoted. A test that passes, fails differently, errors, flips or is refused counts as no test, and `vmd merge` lists it under "Red tests the driver refuted". A verifier's word that it ran a test is not proof.

A claim confirmed with evidence only, or whose red test the driver refuted, goes to a **second blind verifier** (`vmd run --role verifier2`). If the two disagree, it is reported as `disputed`. A real defect must never be rejected only because a test was hard to write.

Verification must run in a different context from the finding of the same unit: a new subagent, a new headless process, or a new chat. Never verify your own claims in the same context.

Then run `vmd merge`. It joins findings and verdicts, marks duplicates across units, gives each finding a fingerprint, and writes `.vmd/findings.json` and `.vmd/REPORT.md`. On request: `vmd export --format sarif` writes `.vmd/vmd.sarif` (confirmed findings only) for GitHub code scanning, and `vmd compare <old>/findings.json .vmd/findings.json` lists the defects two runs share and those only one found.

**Sandbox (when the user wants tests isolated, or the code is untrusted):** `vmd init --sandbox`, set `sandbox.setup` in `.vmd/config.json` (for example `["pip install -e .[test]"]`), then `vmd sandbox build`. Every test then runs in a container with no network and a read-only project, agents run tests only through `vmd exec -- <command>`, and `vmd prove --sandbox` uses the same container. Building the image downloads a base image: ask the user before the first build.

## Phase 4: fix (only when the user asks)

Do not change code until the user asks for fixes and says which ones (for example "all high and medium", or a list of ids). Then follow [references/fixer.md](references/fixer.md):

- `vmd lanes` groups the chosen findings into lanes that touch disjoint files. Lanes may run in parallel, each in its own git worktree or copy. Findings that share a file run one after the other in the same lane.
- **Size the parallelism to the machine.** Each lane runs test suites, and test runners start a worker per core on their own. `vmd run --role fixer` starts about one lane per 3 CPU cores by default, tells each lane its number of test workers and waits while the machine is overloaded; if you start the lanes yourself, keep to the number `vmd lanes` prints and cap each runner's workers (`--maxWorkers=2`, `-n 2`, `-p 2`). Also share one test database server, and keep worktrees out of folders watched by Spotlight, cloud sync or an editor. In a real run, 12 lanes on an 18-core laptop pushed the load to 3 times the core count.
- For each finding:
  1. Write the regression test first; it must fail on the old code. A finding proven by evidence instead of a test still gets the closest test the project can run (an integration test, a test against a fake service), or a written reason why none can exist.
  2. Make the smallest root-cause fix.
  3. Run the new test and the module's tests; both must be green.
  4. Make one commit per finding if the user allows commits; otherwise write one patch file per finding.
- After each lane, `vmd prove --lane <lane> --worktree <path>`: the driver runs each regression test on the base commit (it must fail) and in the lane (it must pass). Report a fix as proven only with status `fix_proven`.
- After each lane, a reviewer in a fresh context checks the lane ([references/reviewer.md](references/reviewer.md)). Must-fix issues go back to the fixer once.
- Regenerate generated files (API schemas, lock files, docs builds) **once, after all lanes are merged**, never inside a lane.

## Phase 5: cross-review until dry

Fixes written in isolation break each other. After merging all lanes, run cross-review rounds over the changes of the last round only: `vmd crossreview --since <commit>` builds the packets. Instructions: [references/crossreview.md](references/crossreview.md).

Each confirmed defect is fixed as in Phase 4, and the next round reviews those fixes. Stop when a round confirms nothing new, or after the number of rounds the user set (default 4). Report every round's numbers.

## Optional: project map (only when the user asks)

When the user asks for a map, a diagram or how the project fits together, build one from what the sweep already knows; never build it unasked. Plan with `--map` if the user asks before the sweep (the finders then write a short summary of each file), or run `vmd run --role mapper` afterwards (read-only, cheap model by default). Then `vmd map` writes `.vmd/MAP.md` (Mermaid diagram and tables), `.vmd/model.json` and `.vmd/map.dot` without asking any model. Show the diagram, the modules with confirmed defects, the defects that cross modules and the limits. Steps, format and limits: [references/map.md](references/map.md).

## Reporting

End with:
- lines in scope, units, contract units;
- the coverage result, and the deferred lines if a budget was used;
- claims, and confirmed / disputed / rejected / needs-owner counts by severity, with how each was proven (a test the driver saw fail, or evidence), and the red tests the driver refuted;
- what was fixed, what was not and why;
- test results and cost;
- the open questions for the user.

Never write "no bugs remain" or anything that suggests completeness of defect finding; write "every planned line was reviewed; N defects were confirmed".
