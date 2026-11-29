# Changelog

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
