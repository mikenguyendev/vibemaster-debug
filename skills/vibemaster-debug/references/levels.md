# Levels and cost

| Level | Scope | When | Rough cost |
|---|---|---|---|
| `quick` | Only the lines changed since `--base` (default `HEAD~1`), plus their enclosing functions | Every pull request | small; grows with the PR |
| `standard` | Every file changed since `--base`, whole files | Before a release; after a large feature | ~640 tokens per line in scope for find + verify |
| `full` | Every line of every tracked source file | First sweep of a project; an inherited or AI-generated codebase | ~640 tokens per line for find + verify |
| `full` + fix + cross-review | As `full`, then fix and review until a round is dry | When the code must be cleaned up | 3 to 5 times the find + verify cost |

The figure of ~640 tokens per line comes from a real sweep of 37,500 changed lines (about 24 million tokens for finding and blind verification, 81 units, 164 agent runs). Your figure depends on your model, the density of the code and how many defects it has. `vmd estimate` uses 640 by default; change it with `--tokens-per-line` after your pilot.

## Spending less

- **Route roles to models.** `.vmd/agents.json` has a `roles` map (`finder`, `contract`, `verifier`, `verifier2`, `crossreview`, `fixer`, `reviewer`) and example entries `claude-fast`, `claude`, `claude-strong`. A sensible split: a cheaper model for the finder's first pass on low-risk units, a strong model for verification and fixing, where precision matters. Measure first: run the seeded-bug example with the cheaper finder, compare recall with the strong one, and keep the cheaper one only if it holds up.
- **Budget by risk.** `vmd plan --budget-lines N` (or `--budget-tokens N`) plans the riskiest units first. Risk is ranked by git churn and by risky constructs (auth, sessions, money, SQL, locks, async, retries, caches, deletes, migrations, parsing, time zones), with tests lowered. Everything else is recorded as deferred, never as reviewed. Run the next budget later.
- **Quick on every PR, full once.** A `full` sweep of an inherited or AI-generated codebase, then `quick` on each pull request, costs far less than repeated full sweeps.
- **Price it.** `vmd estimate --price finder=<usd per M tokens>,verifier=<usd per M tokens>` prints a money estimate for your rates.

## Always pilot first

Run 5 units, then look at:
- tokens and minutes per unit;
- claims per 1,000 lines;
- the share of claims the verifier rejects. Above 30% means the finder brief needs tightening for this codebase before you spend more.

## What a level does not cover

A sweep reviews code in scope. A defect that sits entirely in code outside the scope (unchanged files at `standard`, untouched lines at `quick`) is only found if a unit's trace leads there. Use `full` when you need every line.
