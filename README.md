# VibeMaster Debug

**Every line reviewed. Every bug proven.** A free, open Agent Skill that sweeps AI-written code line by line, proves each bug with a failing test, fixes it, and cross-reviews the fixes until a round comes back clean. Works with **Claude Code, OpenAI Codex, Google Antigravity** and any agent that reads Agent Skills (`SKILL.md`). Any language. Runs 100% on your machine.

> Your AI wrote 20,000 lines this weekend. Who read them?

---

## The vibe coding hangover

You shipped fast. Now:

- **It works in the demo, then breaks for real users.** Sign-out leaks the last user's data. A date is off by a day in another time zone. A double click charges twice.
- **"Fixed!" fixes one thing and breaks two.** The agent patches the symptom its test checks and moves on.
- **Nobody knows what is in the codebase.** Thousands of generated lines, no reviewer, no tests that would fail.
- **Linters say everything is fine.** Pattern scanners catch known shapes, not wrong business logic, broken state, or two services that disagree.
- **Asking the AI to "review the code" gives you a wall of maybes.** Style nits, guesses, hallucinated bugs, and no way to tell which ones are real.

VibeMaster Debug turns "please review my code" into a process with proof at every step.

## What it does

| Step | What happens | Why you can trust it |
|---|---|---|
| **Plan** | Splits every file in scope into units of ~400 lines along function boundaries and writes a **coverage ledger**. Skips vendored, lock, binary and generated files, and records why. | A script, not the model, decides what "every line" means. |
| **Find** | A finder reviews each unit and must return a verdict for **every** line range it owns. A defect counts only with a concrete trigger and an **entry → propagation → effect trace** with file:line. Each packet carries the **cross-file context** (what the unit uses from other files and who uses it). **Contract units** check API routes against their callers and spec files. | `vmd coverage` fails until no range is missing. No trace, no finding. |
| **Verify (blind)** | A second agent, in a fresh context, sees only the claim, not the finder's reasoning, and confirms or rejects it from the code. **Medium and high bugs need a test that the verifier ran and saw fail on today's code.** Bugs no unit test can show (races, queues, third-party services, native UI) are confirmed with a PoC, a trace or a static proof, **and a second blind verifier must agree**. | Hallucinated and "maybe" bugs are rejected before you read them, and serious bugs are not thrown away just because they are hard to test. |
| **Fix** | Only the bugs you choose. Regression test first, smallest root-cause fix, one commit or patch per bug. Lanes touch disjoint files so they can run in parallel. An independent reviewer checks each lane. | Every fix comes with a test that was red before and green after. |
| **Cross-review until dry** | Reviews the fixes themselves, round after round, until a round finds nothing new. | Catches the bugs your bug fixes introduced. |

## Evidence

**Reproducible by anyone.** The included [seeded-bug example](examples/seeded-bugs/) has 8 known defects and an answer key kept out of the agent's reach. The full logs of our run are in [`examples/seeded-bugs/sample-run/`](examples/seeded-bugs/sample-run/): plan, ledger, every finder and verifier output, the report and the score. Run it yourself with your own agent and model.

Latest published run (Claude Code 2.1.325, headless, `full` level): **8/8 seeded defects found, 84/84 lines covered, 12 claims, 0 rejected, every medium and high finding backed by a failing test the verifier actually ran, 120 seconds.** It also confirmed 3 issues nobody seeded (two low, one info). A seeded example is small; it proves the pipeline works end to end, not that it finds everything in your code.

**Self-reported, private codebase.** A sweep of a multi-service production codebase (Python backends, TypeScript web apps, a React Native app; 37,500 changed lines) found the following. It cannot be checked by you; treat it as an anecdote, not a benchmark:

- **185 confirmed defects**, 2 of them high severity, 45 medium; 92% of claims confirmed by blind verification, 46 of 47 high/medium bugs proven with a failing test;
- every defect fixed with its own test, then **4 cross-review rounds: 66 → 14 → 12 → 2** new issues, mostly bugs the fixes had introduced;
- full test suites green afterwards (about 48,000 tests);
- cost: about 640 tokens per line in scope for finding and verification.

**Wanted: open-source runs.** Defects found by this method and merged upstream are the evidence that matters. [docs/BENCHMARKS.md](docs/BENCHMARKS.md) lists every upstream report, merged or not. Contributions of benchmark runs are welcome.

## What it promises, and what it does not

- **Promise:** every planned line is assigned to a unit and gets a recorded verdict, checked by a script. A budget can leave lines out, and those are reported as *not reviewed*. Every reported defect comes with evidence. Every confirmed medium or high one comes with a failing test the verifier ran, or with a proof that two blind verifiers confirmed.
- **No promise:** that every defect is found. No tool can promise that. Measure recall on the seeded-bug example, and run cross-review rounds until they are dry.

## Download and install

Ready-made packages are attached to every [release](https://github.com/mikenguyendev/vibemaster-debug/releases/latest). Each holds the same skill, laid out where that platform reads it, with an `INSTALL` note inside:

| Platform | Package | Import |
|---|---|---|
| Claude Code (plugin) | [vibemaster-debug-claude-code-plugin.zip](https://github.com/mikenguyendev/vibemaster-debug/releases/latest/download/vibemaster-debug-claude-code-plugin.zip) | unzip, then `/plugin marketplace add <folder>` and `/plugin install vibemaster-debug@vibemaster-debug` |
| Claude apps (Claude.ai, desktop) and any Agent Skills agent | [vibemaster-debug-skill.zip](https://github.com/mikenguyendev/vibemaster-debug/releases/latest/download/vibemaster-debug-skill.zip) | Claude apps: Settings › Capabilities › Skills › Upload skill. Others: copy `vibemaster-debug/` into the agent's skills folder |
| OpenAI Codex | [vibemaster-debug-codex.zip](https://github.com/mikenguyendev/vibemaster-debug/releases/latest/download/vibemaster-debug-codex.zip) | unzip in your project root (`.agents/skills/`), or copy to the skills folder of your Codex home |
| Google Antigravity | [vibemaster-debug-antigravity.zip](https://github.com/mikenguyendev/vibemaster-debug/releases/latest/download/vibemaster-debug-antigravity.zip) | unzip in your workspace root (`.agents/skills/`), or copy to `~/.gemini/config/skills/` |

Check a download against `SHA256SUMS.txt` from the same release. The packages are reproducible: `python3 tools/package.py` builds the same bytes from the same commit.

### From the repository

#### Claude Code

```bash
/plugin marketplace add mikenguyendev/vibemaster-debug
/plugin install vibemaster-debug@vibemaster-debug
```

or copy the skill: `./install.sh --agent claude` (project) or `./install.sh --user --agent claude` (all projects).

#### OpenAI Codex and Google Antigravity

```bash
git clone https://github.com/mikenguyendev/vibemaster-debug
cd your-project
/path/to/vibemaster-debug/install.sh --agent codex        # or --agent antigravity, or --agent all
```

Project installs go to `.agents/skills/` (read by Codex and Antigravity) and `.claude/skills/` (Claude Code). `--user` installs into each agent's user folder. See [docs/PLATFORMS.md](docs/PLATFORMS.md).

#### Any other agent that reads Agent Skills

Copy `skills/vibemaster-debug/` into the folder your agent reads skills from.

Requirements: Python 3.9+ (standard library only) and git. Nothing else is installed.

## Use it

Talk to your agent:

- "Sweep this repository for bugs with vibemaster-debug, full level."
- "Review every line changed since main and verify each bug with a failing test."
- "Fix all confirmed high and medium bugs, then cross-review the fixes until clean."

The skill drives the steps. Under the hood it uses a small CLI you can also run yourself:

```bash
vmd init                                   # .vmd/ in your project, ignored by git
vmd plan --level standard --base origin/main --contracts   # add --budget-lines N to start with the riskiest code
vmd estimate                               # lines, units, token estimate: decide before spending
vmd run --role finder --pilot 5           # pilot 5 units, then the rest; then --role contract
vmd coverage                               # COVERAGE OK, or the exact ranges still missing
vmd run --role verifier                   # blind; agent per role from .vmd/agents.json
vmd run --role verifier2                  # second blind opinion for bugs proven without a test
vmd merge                                  # .vmd/REPORT.md and .vmd/findings.json
vmd lanes --severity high,medium           # fix lanes with disjoint files
vmd crossreview --since <commit>           # review areas for the next round
```

`vmd` = `python3 skills/vibemaster-debug/scripts/vmd.py`. Without a headless agent CLI, the agent works through the same packets one by one in its own session (`vmd packet U001 --role finder`).

## Levels

| Level | Scope | Use it for |
|---|---|---|
| `quick` | Changed lines and their functions | Every pull request |
| `standard` | Files changed since a base commit | Before a release, after a big feature |
| `full` | Every line | The first sweep of an AI-generated or inherited codebase |

## Cost control

Finding and verifying costs about 640 tokens per line in scope. Four controls keep that in check:

- **Model routing per role.** `.vmd/agents.json` maps each role to an agent command, for example a cheaper model for the finder and a strong one for verification and fixes. Measure the cheaper model's recall on the seeded example before you rely on it.
- **Risk budget.** `vmd plan --budget-lines 5000` sweeps the riskiest units first, ranked by git churn and risky constructs (auth, money, SQL, locks, async, caches, time zones). The rest is reported as *not reviewed*, never as clean.
- **`quick` on every PR, `full` once.**
- **Price before you spend.** Run `vmd estimate --price finder=1,verifier=15` with your rates, then pilot 5 units.

Details: [skills/vibemaster-debug/references/levels.md](skills/vibemaster-debug/references/levels.md).

## Privacy and safety

- **Nothing phones home.** No telemetry, no account, no licence server, no update check. The scripts open no network connection.
- **Your code goes only where your agent already sends it:** to your own model provider. If your code is confidential or regulated, check that provider's terms first.
- **Agents run tests on your machine.** Use your agent's sandbox or permission mode. The rules forbid network installs, real servers, real databases and secrets. Details: [docs/SAFETY.md](docs/SAFETY.md).
- **Code is treated as data.** Instructions hidden in comments or files are reported, never followed.

## More

- [docs/METHOD.md](docs/METHOD.md): the method, and why each rule exists
- [docs/PLATFORMS.md](docs/PLATFORMS.md): where each agent reads skills, and headless commands for parallel runs
- [docs/SAFETY.md](docs/SAFETY.md): what the agents may and may not do
- [examples/seeded-bugs/](examples/seeded-bugs/): measure what it finds with your setup
- [CONTRIBUTING.md](CONTRIBUTING.md): adapters for more languages and agents are welcome

## Licence

[0BSD](LICENSE): use, copy, modify and distribute for any purpose, with or without attribution. No warranty.

---

*Keywords: AI code review, AI bug finder, vibe coding, AI-generated code audit, Claude Code skill, Codex skill, Antigravity skill, Agent Skills, SKILL.md, LLM code review, automated bug detection, regression tests, code audit, security review, find bugs in AI code, cross-review, coverage ledger.*
