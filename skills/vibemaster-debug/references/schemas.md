# Output schemas

All files are JSON, UTF-8. Paths are relative to the project root. `vmd record` and `vmd merge` validate the required fields and refuse a file that lacks them.

## Finder output: `.vmd/out/<unit>.finder.json`

```json
{
  "unit": "U001",
  "passes": 2,
  "coverage": [
    {"file": "src/billing/invoice.py", "start": 1, "end": 120, "verdict": "clean"},
    {"file": "src/billing/invoice.py", "start": 121, "end": 260, "verdict": "findings"}
  ],
  "findings": [
    {
      "id": "U001-01",
      "severity": "high|medium|low|info",
      "category": "logic|state|timezone|concurrency|security|data_loss|data_corruption|crash|config|uiux|i18n|test_defect|docs",
      "title": "One sentence",
      "locations": [{"file": "src/billing/invoice.py", "line": 142, "symbol": "apply_discount"}],
      "trigger": "The concrete situation that makes it happen",
      "impact": "What the user, the data or the business suffers",
      "trace": [
        {"kind": "entry", "file": "src/api/orders.py", "line": 88, "description": "..."},
        {"kind": "propagation", "file": "src/billing/invoice.py", "line": 130, "description": "..."},
        {"kind": "effect", "file": "src/billing/invoice.py", "line": 142, "description": "..."}
      ],
      "hints": ["fix idea: ...", "test idea: ..."],
      "confidence": "high|medium|low"
    }
  ],
  "notes": "Quoted instructions found in the code, places you could not check, assumptions."
}
```

Required: `unit`, `coverage` (one entry per owned range: `verdict` is `clean`, `findings` or `skipped`; `skipped` needs `reason`), `findings` (each with `id`, `severity`, `title`, `locations`, `trigger`, `impact`, `trace` holding at least one `entry`, one `propagation` and one `effect`).

## Verifier output: `.vmd/out/<unit>.verifier.json`

```json
{
  "unit": "U001",
  "verdicts": [
    {
      "id": "U001-01",
      "verdict": "confirmed|rejected|needs_owner",
      "severity": "high|medium|low|info",
      "severity_changed_because": null,
      "reason": "Evidence with file:line",
      "red_test": {"file": ".vmd/tmp/verify-U001/test_u001_01.py", "command": "pytest .vmd/tmp/verify-U001/test_u001_01.py", "failing_assertion": "..."},
      "duplicate_of": null
    }
  ],
  "project_left_clean": true
}
```

Required: `unit`, `verdicts` (each with `id`, `verdict`, `severity`, `reason`). A `confirmed` verdict at `medium` or `high` needs `red_test` (or `red_test: null` plus a `reason` that says why no test could run).

## Fixer output: `.vmd/out/<lane>.fixer.json`

```json
{
  "lane": "L01",
  "findings": [
    {"id": "U001-01", "status": "fixed|not_fixed", "patch": ".vmd/patches/U001-01.patch", "test": "tests/test_u001_01_discount.py",
     "red_before": "the failing assertion on the old code", "summary": "Root cause and change in one or two sentences",
     "reason": null, "behaviour_change": "What users will notice, or null"}
  ],
  "tests_run": [{"command": "...", "result": "N passed / M failed"}],
  "regenerate": ["generated files that must be rebuilt after merging"],
  "docs_to_update": ["file: sentence that is now wrong"],
  "new_candidates": ["defects noticed but not fixed"]
}
```

## Reviewer output: `.vmd/out/<lane>.reviewer.json`

```json
{"lane": "L01", "verdicts": [{"id": "U001-01", "ok": true, "issues": [{"level": "must_fix|should_fix|note", "text": "file:line, what is wrong, what to do"}]}], "tests_run": [], "summary": "..."}
```
