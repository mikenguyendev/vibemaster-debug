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
| **Find** | A finder reviews each unit and must return a verdict for **every** line range it owns. A defect counts only with a concrete trigger and an **entry → propagation → effect trace** with file:line. | `vmd coverage` fails until no range is missing. No trace, no finding. |
| **Verify (blind)** | A second agent, in a fresh context, sees only the claim, not the finder's reasoning, and confirms or rejects it from the code. **Medium and high bugs need a test that fails on today's code.** | Hallucinated and "maybe" bugs are rejected before you read them. |
| **Fix** | Only the bugs you choose. Regression test first, smallest root-cause fix, one commit or patch per bug. Lanes touch disjoint files so they can run in parallel. An independent reviewer checks each lane. | Every fix comes with a test that was red before and green after. |
| **Cross-review until dry** | Reviews the fixes themselves, round after round, until a round finds nothing new. | Catches the bugs your bug fixes introduced. |

## Proof from a real sweep

On a real multi-service production codebase (Python backends, TypeScript web apps, a React Native app; 37,500 changed lines):

- **185 confirmed defects**, 2 of them high severity, 45 medium; 92% of claims confirmed by blind verification, 46 of 47 high/medium bugs proven with a failing test;
- every defect fixed with its own test, then **4 cross-review rounds: 66 → 14 → 12 → 2** new issues, mostly bugs the fixes had introduced;
- full test suites green afterwards (about 48,000 tests);
- cost: about 640 tokens per line in scope for finding and verification.

On the included seeded-bug example (2 files, 84 lines, Python and JavaScript), a run with headless Claude Code found **8 of 8** seeded defects plus one real defect we had not seeded. Coverage was complete, and every claim was confirmed by blind verification, in about five minutes.

Your numbers will differ with your code and your model. The seeded-bug example lets you measure them yourself before you spend anything.

## What it promises, and what it does not

- **Promise:** every line in scope is assigned to a unit and gets a recorded verdict, checked by a script. Every reported defect comes with evidence, and every medium or high one with a failing test.
- **No promise:** that every defect is found. No tool can promise that. Measure recall on the seeded-bug example, and run cross-review rounds until they are dry.

## Install

### Claude Code

```bash
/plugin marketplace add mikenguyendev/vibemaster-debug
/plugin install vibemaster-debug@vibemaster-debug
```

or copy the skill: `./install.sh --agent claude` (project) or `./install.sh --user --agent claude` (all projects).

### OpenAI Codex and Google Antigravity

```bash
git clone https://github.com/mikenguyendev/vibemaster-debug
cd your-project
/path/to/vibemaster-debug/install.sh --agent codex        # or --agent antigravity, or --agent all
```

Project installs go to `.agents/skills/` (read by Codex and Antigravity) and `.claude/skills/` (Claude Code). `--user` installs into each agent's user folder. See [docs/PLATFORMS.md](docs/PLATFORMS.md).

### Any other agent that reads Agent Skills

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
vmd plan --level standard --base origin/main
vmd estimate                               # lines, units, token estimate: decide before spending
vmd run --role finder --agent claude --pilot 5   # pilot 5 units, then the rest
vmd coverage                               # COVERAGE OK, or the exact ranges still missing
vmd run --role verifier --agent claude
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

Costs and the pilot rule: [skills/vibemaster-debug/references/levels.md](skills/vibemaster-debug/references/levels.md).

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
