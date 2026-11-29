# The method

VibeMaster Debug is a way to run many short, focused reviews and keep them honest. Each rule below exists because skipping it produced bad results in real sweeps.

## 1. Small units, a ledger, a machine check

Large context windows do not make a model read every line. A unit of ~400 lines along function boundaries is small enough to read carefully and large enough to keep the surrounding code in view.

The ledger lists every line range in scope and the unit that owns it. A finder must return a verdict (`clean`, `findings`, or `skipped` with a reason) for every range it owns. `vmd coverage` refuses to pass while any range lacks one. "Every line was reviewed" is a fact you can check, not a feeling.

## 2. The evidence bar

A finding needs:

- a **trigger**: a concrete situation that can happen in real use;
- a **trace**: at least one `entry`, one `propagation` and one `effect` step, each with file and line.

This one rule removes most noise: style remarks, "might be a problem" and invented bugs cannot meet it. In a real sweep it kept the share of rejected claims between 4% and 8%.

## 3. Blind verification

The verifier runs in a fresh context and sees only the claim: title, locations, trigger, impact. It does not see the finder's trace or hints. If it saw them, it would tend to agree. It has to rebuild the case from the code, and for every medium or high defect it writes a test that fails on the current code.

Some agreement bias remains when the finder and the verifier use the same model. You can configure a different model or agent for the verifier in `.vmd/agents.json`.

## 4. Two passes per unit

The finder reviews its unit, then reviews it again asking "what did I miss?": other callers, error paths, boundary inputs, other platforms, roles, time zones. The second pass is cheap and finds a real share of defects.

## 5. Fixes in lanes with disjoint files

Findings that touch the same file go into one lane and are fixed one after the other; lanes with disjoint files can run in parallel in separate worktrees. Each finding gets its test first (red), then the smallest root-cause fix (green), then its own commit or patch. An independent reviewer checks each lane.

Generated files (API schemas, generated clients, lock files, built docs) are regenerated once, after all lanes are merged. When lanes regenerate them in parallel, they overwrite each other.

## 6. Cross-review until dry

Fixes made in isolation break each other: two fixes change one function in two different ways, a fix covers its own test's case and misses another caller, a server change leaves a client behind. After merging, cross-review rounds look only at the changes of the last round. Each confirmed defect is verified blind and fixed, and the next round reviews those fixes.

In a real sweep the rounds found 66, 14, 12 and 2 new issues. Most were real defects the earlier fixes had introduced or exposed.

## 7. Where logic keeps churning, write a matrix

If the same function is fixed in round after round, stop patching. Write a table-driven test that walks every sequence that matters (success, timeout then success, timeout then refusal, restart in between, and so on) and asserts the outcome of each. Fix the function against the table, once.

## 8. Measure, don't promise

Coverage is proven by the ledger. Finding every defect is not something any method can prove. The seeded-bug example gives you a recall figure for your own agent and model. Report "every line in scope was reviewed; N defects were confirmed", never "no bugs remain".
