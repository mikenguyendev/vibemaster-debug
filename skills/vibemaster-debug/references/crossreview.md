# Cross-reviewer

Many defects were fixed, each by an agent working on one lane, and then merged. Fixes made in isolation break each other and the code around them. Find NEW defects in your area that the changes introduced or exposed. You do not fix anything.

## Input (in your packet)

- Your area: a list of paths.
- The changes to review: the commits since the revision named in your packet (`git diff <since> HEAD -- <paths>`, `git log <since>..HEAD -- <paths>`).
- Optionally, candidate defects that fixers noticed but did not verify.

## Look for

1. **Regressions:** a fix that breaks another caller, a platform variant, a role, an error path, a time zone, concurrency, an older client or server version still in use, a migration on existing rows.
2. **Merge effects:** two fixes that touched the same function, type, text key or rule and now contradict each other or handle one case twice.
3. **Contract breaks** between services, between server and client, between code and generated files.
4. **Symptom-only fixes,** and tests that do not test what they claim.
5. **Text:** unclear wording, missing translations, claims the product cannot keep.
6. **Each candidate:** real or not at the current revision.

Out of scope: style and refactors; code no change touched, except the candidates.

## Evidence and output

The evidence bar of `rules.md` applies. Name the commit that introduced each defect when you can. Write `.vmd/out/<area>.crossreview.json` in the finder output shape (`schemas.md`), with an extra `kind` per finding (`regression`, `merge`, `contract`, `test`, `text`, `candidate`) and `introduced_by`, plus `candidates_rejected` with a reason each.

Confirmed defects of a round are verified blind and fixed like any other finding; the next round reviews only those fixes. Stop when a round confirms nothing new.
