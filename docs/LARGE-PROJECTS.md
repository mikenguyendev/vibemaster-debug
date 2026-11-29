# Running it on a large codebase

The sweep itself is light: `vmd` is a small Python script, and finder and verifier agents mostly read code. The load comes from the **fix phase**, when many lanes run at once and each one runs real test suites. This page is a field report from one such run and what to do about it.

## Field report: fix lanes on a multi-service codebase

The project and its data are private, so names are left out. Setting: a laptop with an 18-core Apple M5 Pro, a codebase with two web front-ends (Vitest and Jest), Python back-ends tested with pytest against PostgreSQL, and a mobile app. The fix phase ran 12 headless agent sessions in parallel, one per lane, each in its own git worktree (27 worktrees in all over the phase).

What the machine did during the busiest minutes:

| Measure | Value |
|---|---|
| Load average | 52 to 54, about 3 times the number of cores, for many minutes |
| JavaScript test processes running at once | 58, each using 40 to 75 % of a core |
| Python test runs at once | 6, the longest 16 minutes |
| Test databases | one PostgreSQL database per lane, so heavy disk writes from the database checkpointer |
| Local CI run | one, at the same time |
| macOS file-change service (`fseventsd`) | 64 to 84 % of a core, because worktrees were created, written and deleted all the time |
| `kernel_task` | about 40 %: macOS slowing the CPU to keep it cool |
| Free memory | 39 %: no memory pressure; the limit was CPU and heat |

Nothing failed, and the lanes finished. But a laptop at 3 times its core count is slow for everything else, throttles itself, and makes every test run take longer. Lanes beyond what the cores can carry do not finish sooner: they wait for the same cores.

## What to do

- **Size the lanes to the machine, not to the number of findings.** Each lane runs test suites, and a modern test runner starts one worker per core on its own. A good start: lanes = cores ÷ 3, then watch the load. `vmd lanes` decides which findings can run apart; how many run at the same time is up to you (`--jobs` for `vmd run`, or how many sessions you start).
- **Limit the test runners' own workers in each lane:** `vitest --maxWorkers=2`, `jest --maxWorkers=2`, `pytest -n 2` (with pytest-xdist), `go test -p 2`. Twelve lanes times a runner that takes every core is how the load reaches 50.
- **Run only the related tests inside a lane.** The fixer runs the new test and the tests of the module it touched. Run the full suites once, after all lanes are merged.
- **Share one database server.** One PostgreSQL (or MySQL) server with a database per lane, created and dropped by the project's test setup, costs far less than a server per lane. Consider `fsync=off` and `synchronous_commit=off` on that throwaway test server only, never on a real one.
- **Keep worktrees out of watched folders.** Put them under a folder that Spotlight, cloud sync (iCloud Drive, Dropbox, OneDrive) and your editor's file watcher ignore, and delete them as soon as a lane is merged. This is what kept `fseventsd` busy.
- **Do not run CI on the same machine during the fix phase,** or give it its own time slot.
- **Watch it:** `uptime` (load), Activity Monitor or `top -o cpu`. If the load stays above twice the core count, stop starting new lanes until it falls.
- **Plan for heat on a laptop:** plugged in, on a hard surface; expect the last lanes to run slower than the first.

The figures above are from the fix phase only; the find and verify phases were not measured in the same way.
