# Changelog

## 0.4.0

- **Project map, on request:** `vmd map` draws the project from what the sweep knows, without asking any model: modules (directories, depth automatic or `--depth N`), code dependencies from the symbol scan, HTTP calls between client and server by path prefix, spec files, external systems, coverage per module, and every verified defect with the modules its trace crosses. Outputs: `.vmd/MAP.md` (Mermaid diagram and tables), `.vmd/model.json` (format `vibemaster-debug.map` version 1, for any diagram tool or skill), `.vmd/map.dot` (Graphviz). Works on a plan alone (structure only, grey) as well as after a sweep.
- **What each file does:** new read-only role `mapper` (`vmd run --role mapper`, `claude-fast` by default) writes a short summary per file: purpose, what it provides, what it talks to outside the code (databases, services, queues, files, environment variables, devices). Or plan with `--map` and the finders write the same summaries during the sweep. Summaries are validated like any other output.
- Example: `examples/seeded-bugs/sample-map/`, the map of the sample run (mapper on Haiku: USD 0.025 for 4 units); the README shows its diagram.
- The skill builds a map only when the user asks; `references/map.md` gives the steps, the format and the limits.

## 0.3.1

- Author: Mike Nguyen (licence, plugin and marketplace manifests, README). No change to the skill or the driver.

## 0.3.0

Where cost is controlled, cross-file context that does not bloat packets, and measured before/after figures.

- **Hard spending cap:** `vmd run --max-cost USD` and `--max-tokens N` start no new packet once the whole sweep (all roles, earlier runs included) has spent that much. Stopped packets leave their lines without a verdict, so coverage stays incomplete; `vmd run` exits with code 3 and lists them.
- **Real spend:** every agent run is recorded in `.vmd/spend.jsonl` with the tokens and cost the agent reported (the Claude examples now pass `--output-format json`; JSON usage objects from other agents are read too), or an estimate marked as one. New command `vmd spend`: totals per role and agent, per 1,000 planned lines. `REPORT.md` carries the total.
- **Cross-file context is quoted, not pointed at:** each entry now carries the line itself and the comment or docstring line next to it, where units and conventions are written, so the finder rarely needs to open another file. Generic verbs (`get`, `set`, `load`, ...) and comment lines no longer produce false matches.
- **Seeded example:** 10 defects, two across a boundary (S9 web page vs. API response, S10 percent vs. fraction between two modules); `answers.json` accepts other locations of the same defect (`also`).
- **Measured benchmark** in `examples/seeded-bugs/benchmark-0.3/`: driver 0.1 vs. 0.3 vs. 0.3 with a cheap finder, cost as reported by the agent. Same recall (10/10); the cheap finder cut the finder's cost by 95 % and the sweep's by 27 % against 0.1. The page also says what this example cannot show.
- **Large codebases:** `docs/LARGE-PROJECTS.md`, a field report of machine load during a 12-lane fix phase on an 18-core laptop, and how to size lanes and test runners. The skill and the fixer brief now cap lanes and test workers.
- Verifier brief: make races, clocks and services testable first (barriers, fixed clocks, stubs) before falling back to evidence without a test.
- README shows what is new, badges, the new commands and the measured figures.

## 0.2.0

Cost, cross-file blind spots, hard-to-test bugs, and evidence.

- **Downloadable packages** for each platform, attached to every release: Claude Code plugin, generic Agent Skill (Claude apps and any Agent Skills agent), OpenAI Codex, Google Antigravity. Built reproducibly by `tools/package.py`, with `SHA256SUMS.txt`; a release workflow attaches them to each `v*` tag. The Claude Code plugin passes `claude plugin validate`.
- **Cost control:** a `roles` map in `.vmd/agents.json` routes each role to its own agent command or model (examples `claude-fast`, `claude`, `claude-strong`). `vmd plan --budget-lines N` / `--budget-tokens N` plans the riskiest units first (git churn and risky constructs) and records the rest as deferred, which coverage and the report show as NOT REVIEWED. `vmd estimate --price` gives a money estimate.
- **Cross-file context:** every finder packet lists the definitions the unit uses from other files and the places that use what it defines, from a repository-wide symbol index.
- **Contract units:** `vmd plan --contracts` pairs API routes with their client calls by path prefix, and adds spec files (OpenAPI, protobuf, GraphQL, AsyncAPI). They are reviewed with the new `contract` role.
- **Hard-to-test defects:** a verifier may confirm a medium or high defect with evidence (`poc`, `trace` or `static`, plus why no test and the reproduction) instead of a failing test; such claims need a second blind verifier (`verifier2`). If the two disagree, the claim is reported as `disputed`. A real defect is no longer at risk of rejection only because a test was hard to write.
- **A red test counts only if it ran:** `red_test` needs `"ran": true` and the failing assertion that was seen. The Claude command examples now allow the usual test runners and scripts in `.vmd/tmp/`, so headless runs can execute their tests.
- **Evidence:** the full logs of a run on the seeded example are in `examples/seeded-bugs/sample-run/`; `docs/BENCHMARKS.md` separates reproducible evidence from self-reported figures and sets out how open-source benchmark runs are reported.
- `docs/METHOD.md`: how cross-file and cross-service defects are covered, and the limits of each mechanism.
- Fixed: `python3 -B …` test commands were refused by the Claude example's allowed-tools patterns; verifiers are also told to run tests with the plainest command form.
- Fixed: a client call such as `api.post('/x')` was also taken for a server route; contract units now need a server and a client at different places.

## 0.1.0

First public version.

- Agent Skill `vibemaster-debug` (`SKILL.md`, references for finder, verifier, fixer, reviewer, cross-reviewer, rules, schemas, levels, test adapters).
- Driver `vmd.py` (standard library only): `init`, `plan` (quick / standard / full), `estimate`, `packet`, `record`, `coverage`, `run`, `merge`, `lanes`, `crossreview`, `score`, `status`.
- `install.sh` for Claude Code, OpenAI Codex and Google Antigravity (project or user scope); Claude Code plugin manifest.
- Seeded-bug example (Python and JavaScript, 8 defects) and tests of the driver.
