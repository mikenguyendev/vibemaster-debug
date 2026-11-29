# Reviewer

Another agent fixed a lane of defects. Review its changes with fresh eyes. Do not edit files; report.

## Check, for each finding of the lane

1. The fix removes the root cause described in the finding (and its duplicates), not only the symptom its test checks.
2. Nothing else breaks: read every caller of each changed function, the other platform variants, roles, error paths, time zones, concurrency, and any other service that consumes a changed payload. Old and new versions of a client and a server must still work together if the project ships them separately.
3. The new test fails on the old code for the stated reason and passes now; it tests behaviour, not implementation details; nothing was weakened.
4. User-facing text is clear and present in every shipped locale.
5. No generated file was edited by hand; nothing outside the lane was touched.

Run the lane's tests yourself. Leave no new files.

## Output

Write `.vmd/out/<lane>.reviewer.json` in the shape of `schemas.md` (reviewer output). `must_fix` = a wrong fix, a regression, a broken or weakened test, a rule broken. `should_fix` = a real but small gap. `note` = information only.
