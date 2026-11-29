# Contributing

Contributions are welcome, especially:

- **test adapters** for more ecosystems (`skills/vibemaster-debug/references/test-adapters.md`);
- **headless command examples** for more agents (`docs/PLATFORMS.md`, `DEFAULT_AGENTS` in `vmd.py`);
- **seeded-bug examples** in more languages, each with an `answers.json`;
- better unit splitting for languages where column-0 block detection is weak.

## Rules for changes

- The driver stays standard-library Python 3.9+. No dependencies, no network.
- Every change to `vmd.py` comes with a test in `tests/`. Run `python3 -m unittest discover -s tests`.
- Keep `SKILL.md` short; detail belongs in `references/`.
- Write in plain English. Do not add claims that the method finds every defect, or any compliance or certification wording.
- By contributing you agree that your contribution is released under the Apache License 2.0 of this repository (its section 5: a contribution carries the same terms as the project, the patent grant included).
