# Changelog

## 0.5.0

Cross-file context from syntax trees instead of a text scan, and a run that sizes itself to the machine.

- **The code is parsed.** Cross-file context (finder packets) and the project map now come from syntax trees. Python needs nothing: the standard `ast` module reads definitions, imports (absolute, relative, aliased, re-exported through `__init__.py`), the class of an object where the code states it (`x = Order()`, `self.store = Store()`, `order: Order`, `self.method()`) and base classes, so a call is linked to the file that defines what is called, not to every file that spells the same word. JavaScript, TypeScript, TSX, Go, Rust, Java, Ruby, PHP, C#, C and C++ are parsed with Tree-sitter when the user installs the grammar (optional; the driver itself still needs only the standard library); imports are resolved for JavaScript/TypeScript and Go. Everything else, and any file that does not parse, falls back to the text scan of 0.4.
- **Every link says how it was found:** `import` (exact), `name` (spelling), `attr` (a method call on an object of unknown class, by the method's name). Packets list the exact ones first and mark the others. Map edges carry `confidence` `import`, `mixed`, `symbol-match` or `weak`; weak edges are listed and not drawn.
- **Measured** on ten packages of the CPython 3.9 standard library (127 files, 60,868 lines): the text scan drew 87 of the 90 possible edges between the packages, the syntax trees draw 17, each backed by an import; "uses" entries in packets fell from 4,519 name matches to 1,450, of which 798 are resolved through imports. Details, how to repeat it and what it does not show: `docs/ANALYSIS.md`.
- **Known blind spots are listed, not hidden:** Python files that look names up at run time (`getattr`, `importlib`, `eval`) appear in the plan and on the map; Python files that do not parse are reported; `vmd plan` names the languages a grammar would read better. No engine here infers types beyond what the code states or follows run-time behaviour: dependency injection and plugin registries stay invisible.
- **`vmd run` sizes itself to the machine.** `--jobs` now defaults to `auto`: fix and review lanes cores ÷ 3, verifiers cores ÷ 2 (at most 4), reading roles at most 4. Runs that execute tests are told their number of test workers (packet section "Machine budget", `VMD_TEST_WORKERS`, and four variables test tools read on their own). `--max-load` (default twice the core count) holds new runs back while the machine is overloaded, without ever stalling the sweep. `vmd lanes` prints how many lanes this machine should run at a time. Not yet measured on the codebase of the field report.
- **Fixed:** two runs finishing at the same moment could write the coverage ledger at once; one verdict was lost or the run crashed (`vmd run` with `--jobs` above 1). The ledger is now written under a lock. A lost verdict left coverage incomplete, never falsely complete.
- `.vmd/config.json`: `"syntax": "text"` forces the old scan, to compare or to fall back. `.vmd/plan.json` and `.vmd/model.json` gain an `analysis` block. The map format stays version 1: fields were added, none changed meaning except `confidence`, which has three new values.
- The sample map in `examples/seeded-bugs/sample-map/` is still the one drawn by 0.4.
- **Licence:** from this version the project is published under the Apache License 2.0 (was 0BSD). Use, change and redistribution stay free, commercial use included; a copy must keep the licence and the new `NOTICE` file and say what was changed; contributors grant a patent licence; the name "VibeMaster Debug" is not licensed for other products. Versions 0.1.0 to 0.4.0 stay available under 0BSD. Every package now carries `LICENSE` and `NOTICE`.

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
