# Seeded example, driver 0.6.0-rc.1, every red test re-run by the driver

One complete `full` sweep of [`../project/`](../project/) from a clean state, with the set-up `vmd init` writes (Claude Code headless, every role on the default model, `claude-opus-5-5`; contract units on), and `"proof": "driver"`, the 0.6 default. Run on 2026-11-29.

Commands: `vmd plan --level full --contracts`, `vmd run --role finder`, `vmd run --role contract`, `vmd coverage`, `vmd run --role verifier`, `vmd prove --all`, `vmd run --role verifier2` (nothing to run), `vmd merge`, `vmd score --answers ../answers.json`, `vmd spend`, `vmd export`.

| Recall | Red tests reported | Seen to fail by the driver (`red_observed`) | Medium and high findings that are driver-observed | Cost |
|---|---|---|---|---|
| 10/10 ([score.txt](score.txt)) | 14 | 14 | 8 of 8 | USD 3.56 ([spend.txt](spend.txt)) |

[`code-scanning-upload.json`](code-scanning-upload.json): this run's SARIF, exported with `--uri-prefix examples/seeded-bugs/project`, uploaded to this repository's GitHub code scanning. GitHub processed it with no error (`processing_status: complete`, `errors: null`) and opened 12 alerts on the right files and lines. The test analysis was deleted afterwards.

Machine paths are replaced with `<bench>`, `<agent-tmp>` and `~`; nothing else was edited.
