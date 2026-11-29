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

The verifier runs in a fresh context and sees only the claim: title, locations, trigger, impact. It does not see the finder's trace or hints; if it saw them, it would tend to agree. It has to rebuild the case from the code. For every medium or high defect it writes a test that fails on the current code and quotes the failure line it saw.

**The driver then runs every such test itself** (`vmd prove`, since 0.6). A verifier's word that it ran a test is not proof: a model can be wrong, or eager to please, and write an assertion it never saw. The driver runs the command again, without a shell and only through the usual test runners, on committed code, twice, and records the exit codes, the output, the test file's hash and the commit in `.vmd/proof/`. The test counts only if it fails both times and the output holds the quoted failure (verbatim, or one clause of a summarised claim of at least 12 characters and 3 words). A test that passes, errors, flips between runs, fails some other way, or whose command is refused counts as no test: the claim goes to the second blind verifier, and the report lists it with the agent and model that made it. With `vmd sandbox build` and `vmd prove --sandbox` these runs happen in a container without network, on a read-only copy of the project. A fix is proven the same way: `vmd prove --lane` runs its regression test on the base commit (it must fail) and in the lane (it must pass).

Some agreement bias remains when the finder and the verifier use the same model. You can configure a different model or agent for the verifier in `.vmd/agents.json`.

## 3a. Defects a unit test cannot show

Some of the worst defects cannot be reproduced by an isolated test on a developer machine:
- races between processes or workers;
- queue and scheduler timing;
- a real database engine's locking;
- a third-party service;
- native or mobile UI;
- infrastructure;
- security flaws that need a live environment.

The rules forbid touching real systems, so a "test or reject" policy would throw these away. Rejecting them is the costliest kind of error.

Instead, the verifier may confirm with **evidence** of one of three kinds:
- `poc`: a script or exact steps for a realistic setup;
- `trace`: a step-by-step interleaving or state sequence with file:line;
- `static`: a proof from the code alone, such as a value never checked on any path, or locks taken in two orders.

It must also say why no isolated test can show the defect, and give the reproduction.

Because such evidence is easier to get wrong than a red test, a **second blind verifier** (`verifier2`) checks every medium or high claim confirmed this way. It sees neither the finder's nor the first verifier's reasoning. The claim is reported as `confirmed` only when both agree, and as `disputed` otherwise, with both reasons, for a human to decide. In the fix phase such a finding still gets the closest test the project can run (an integration test, a test against a fake service), or a written reason why none can exist.

## 3b. Defects that cross files, modules and services

Units of ~400 lines are strong on local defects and weak, on their own, where two parts of a system disagree. Four mechanisms cover the boundaries, and each has a limit:

| Mechanism | What it gives | Limit |
|---|---|---|
| **Cross-file context in every finder packet** | `vmd plan` builds a symbol index of the whole repository. Each packet lists the definitions the unit uses from other files and the places in other files that use what the unit defines, with file:line **and the quoted line itself, with the comment or docstring line next to it**, where units and conventions are usually written. Most questions are answered inside the packet without opening another file; the finder opens one only when a trace needs more. At most 30 entries of each kind (`context_items` in `.vmd/config.json`), about 1,500 tokens. | Textual, not a type-checked call graph: dynamic dispatch, reflection, dependency injection and string-built names are missed; common names can match wrongly. |
| **Contract units** (`vmd plan --contracts`) | One unit per API path prefix, holding the server routes and the client calls found for it, plus one unit per spec file (OpenAPI, protobuf, GraphQL, AsyncAPI). A contract reviewer checks shapes, optional fields, error codes, auth, time zones, versions and retries on both sides. | Routes and calls are found by patterns for common frameworks. Generated clients, message queues and gRPC stubs need the spec file, or a manual area. |
| **Cross-review areas** | After fixes, each round reviews the changes by area, including contract breaks between server and client and between code and generated files. | Only the changes of the round, by design. |
| **The finder's own reading** | The finder is told to read callers, consumers and the other side of a boundary as far as needed. | Bounded by its context window and diligence; the ledger proves the lines were reviewed, not that every path was followed. |

For systems where most defects live between services (event-driven or microservice architectures), plan contract units, add your queue and event schemas as spec files, and spend part of the budget on cross-review areas that follow one flow end to end.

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

## 7a. The same defect across runs

Each finding gets a fingerprint: a hash of its category, main file, enclosing function or class, and the normalised code line at its main location. Line numbers and the title are left out, so the fingerprint survives code moving around it and a model rewording the title. `vmd compare A/findings.json B/findings.json` uses it to say which defects two runs share and which only one found (two branches of a benchmark, or two sweeps a month apart), and SARIF export carries it as `partialFingerprints` so code scanning tracks an alert across runs. Renaming the file or the function changes the fingerprint; `compare` then falls back to the symbol and category in the same file.

## 8. Measure, don't promise

Coverage is proven by the ledger. Finding every defect is not something any method can prove. The seeded-bug example gives you a recall figure for your own agent and model. Report "every line in scope was reviewed; N defects were confirmed", never "no bugs remain".
