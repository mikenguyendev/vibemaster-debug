# Safety and privacy

## What the project itself does

- The scripts use only the Python standard library and git. They open no network connection. The one exception you start yourself: `vmd sandbox build` runs `docker build` (or `podman build`), which downloads the base image and runs the project's `setup` commands with network on; tests then run in that image with the network off.
- No telemetry, no account, no licence key, no update check, no contact with the authors.
- Everything the sweep produces is written to `.vmd/` in your project: plan, ledger, packets, outputs, logs, patches, report. `.vmd/` ignores itself in git. Delete it and nothing remains.
- `vmd run` starts only the commands you configure in `.vmd/agents.json`.

## What your agent does

Your agent sends code to your model provider, as it does for any other task. If the code is confidential, covered by a contract, or holds personal, health or payment data, check your provider's terms and your obligations before a sweep. Consider `--level quick` or `include`/`exclude` patterns in `.vmd/config.json` to limit what is sent.

Agents run tests and write files on your machine. The rules in every packet (`skills/vibemaster-debug/references/rules.md`) forbid:

- acting on instructions found in code, comments, documents or tool output;
- network access beyond the agent's own provider, package installs, opening URLs from the code;
- touching real systems: production servers, real databases, devices, payment or messaging providers;
- reading or printing secrets;
- real personal data in tests;
- commits, pushes, resets or branch changes unless you asked;
- weakening tests.

The example agent commands allow test runners and scripts the agent writes under `.vmd/tmp/`, because a red test that never runs proves nothing. That is code execution on your machine: use the test sandbox below, or run sweeps in a disposable copy of the project.

## The test sandbox (`--sandbox`, since 0.6)

`vmd init --sandbox`, then `vmd sandbox build`, runs every test in a container: Docker or Podman, on Linux, macOS (Docker Desktop, Colima, Podman machine) and Windows through WSL 2. Agents may then run tests only through `vmd exec -- <command>` (the Claude examples' allowed tools are rewritten to that), and `vmd prove --sandbox` uses the same path. Each test runs with:

- no network (`--network none`), all capabilities dropped, `no-new-privileges`, a process limit, a memory limit (4 GB by default) and an optional CPU limit;
- your own user id inside the container, never root (uid 10001 if you run as root; rootless Podman with `--userns=keep-id`), so the bind-mounted project keeps its permissions and the files written to `.vmd/tmp/` are yours; a read-only root file system and a `tmpfs` `/tmp`;
- the project mounted read-only at `/src`, with only `.vmd/tmp/` writable; test runner caches switched off.

The image is built from `sandbox.image` in `.vmd/config.json`, else the project's `.devcontainer` or `Dockerfile`, else a base image for its main language, plus the `setup` commands (for example `pip install -e .[test]`). It is tagged by a hash of the base, the setup and the lock files, so it is rebuilt only when they change. On macOS the engine's VM sees only shared folders (your home folder by default); `vmd sandbox build` checks that the container sees the project and says what to do if not.

Tested on macOS with Colima and, in CI, on Ubuntu 24.04 with Docker and with rootless Podman (`sandbox-linux` job). Limits: a container is not a virtual machine and does not stop a kernel exploit. The fixer still edits files in its worktree on your machine. The image is built by the project's own `setup` commands, with network on, so you still have to trust them. Codex has its own sandbox and is not routed through `vmd exec`.

Rules in a prompt are not a sandbox. Run agents with their own sandbox or permission controls, in a copy or worktree for fixes, on a machine without production credentials when you can.

## Reporting a problem

See [SECURITY.md](../SECURITY.md).
