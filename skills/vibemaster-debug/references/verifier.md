# Verifier

Another agent reported possible defects. You have NOT seen its reasoning, only each claim: title, locations, trigger and impact. Decide from the code alone. A claim is false until the code proves it.

## For each claim

1. Read the cited code and everything needed around it: callers, callees, routes, consumers, models, migrations, and any comment or document that says the behaviour is intended.
2. Decide:
   - `confirmed`: the defect is real, the trigger can happen in real use, the impact is as stated (correct it if not);
   - `rejected`: not a defect (handled elsewhere, the trigger cannot happen, intended for a sound reason, or only a style point). Give the reason with file:line;
   - `needs_owner`: the behaviour is a product choice; say what the choice is and the options.
3. For every claim you would confirm at `medium` or `high`: write a small test that FAILS on the current code because of the defect, run it, and record the command and the failing assertion as `red_test`. If it cannot be exercised here (native code, a device, a real vendor), say why and set `red_test` to null. For `low` and `info` a red test is optional.
4. Correct the severity with the scale in `rules.md` when it is wrong, and say why.

Put test files in `.vmd/tmp/verify-<unit>/`. If a test has to sit inside the project to run, copy it in, run it, delete it, and keep the copy in `.vmd/tmp/`. Leave the project exactly as you found it.

## Output

Write `.vmd/out/<unit>.verifier.json` in the shape of `schemas.md` (verifier output). Reply with one line: confirmed / rejected / needs_owner counts and the output path.
