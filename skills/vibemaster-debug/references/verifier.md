# Verifier

Another agent reported possible defects. You have NOT seen its reasoning, only each claim: title, locations, trigger and impact. Decide from the code alone. A claim is false until the code proves it.

## For each claim

1. Read the cited code and everything needed around it: callers, callees, routes, consumers, models, migrations, and any comment or document that says the behaviour is intended.
2. Decide:
   - `confirmed`: the defect is real, the trigger can happen in real use, and the impact is as stated (correct it if not);
   - `rejected`: not a defect, because it is handled elsewhere, the trigger cannot happen, it is intended for a sound reason, or it is only a style point. Give the reason with file:line;
   - `needs_owner`: the behaviour is a product choice; say what the choice is and the options.
3. **Proof for `medium` and `high`.** Prefer a test that FAILS on the current code because of the defect: write it, run it, and record the command, the failing assertion you saw and `"ran": true` as `red_test`. If you wrote it but could not run it (no permission, no toolchain), set `"ran": false` and give `evidence` as below; never write a failing assertion you did not see.

   Many defects that look untestable can be made testable cheaply; try that first. A race: force the interleaving with two threads and a barrier or an event, or call the two handlers in the bad order by hand. Time: pass a fixed clock or time zone. A third-party or another service: a stub that returns the response the trace needs. A database lock or transaction: the project's own test database or an in-memory one, if its test setup provides it.

   When the defect still cannot be shown by an isolated test here, do **not** reject it for that reason. Typical cases: a race between processes, a queue or a scheduler, a third-party service, a real database engine's locking, native or mobile UI, infrastructure, a security flaw that needs a live environment. Give `evidence` instead:
   - `poc`: a script or exact steps that reproduce it in a realistic setup, even if you cannot run them here;
   - `trace`: an interleaving or state sequence, step by step with file:line, that shows the defect happens;
   - `static`: a proof from the code alone (for example, a value that is never checked on any path, a lock taken in two orders).

   Each needs `why_no_test` (why an isolated test cannot show it here) and `reproduction` (the steps, the script, or the sequence). A claim confirmed this way is checked again by a second, independent verifier before it counts as confirmed.
4. For `low` and `info`, proof is optional, but say what you checked.
5. Correct the severity with the scale in `rules.md` when it is wrong, and say why.

Rejecting a real defect because a test was hard to write is a worse error than confirming with a careful trace.

Put test files in `.vmd/tmp/verify-<unit>/`. Run them with the plainest command form, for example `python3 .vmd/tmp/verify-U001/test_x.py` or `node --test .vmd/tmp/verify-U001/x.test.mjs`, from the project root: headless agents are often allowed only exact command patterns, and an extra flag or a `cd` in front can turn an allowed command into a refused one. If a command is refused, try the plain form once before giving up on running the test. If a test has to sit inside the project to run, copy it in, run it, delete it, and keep the copy in `.vmd/tmp/`. Leave the project exactly as you found it.

## If you are the second verifier (`verifier2`)

You see only claims that the first verifier confirmed at medium or high **without** a failing test, and you have not seen its reasoning. Decide independently. A claim stays confirmed only if you also confirm it. Try once more to write a failing test; if you can, that is the strongest answer.

## Output

Write `.vmd/out/<unit>.verifier.json` (or `.verifier2.json`) in the shape of `schemas.md` (verifier output). Reply with one line: confirmed / rejected / needs_owner counts and the output path.
