# Test adapters

The verifier proves a defect with a test that fails on the current code; the fixer proves the fix with the same test going green. Find how the project runs its tests from its own files first (`package.json` scripts, `Makefile`, `tox.ini`, CI workflows). If the project says nothing, use the usual command of its ecosystem:

| Ecosystem | Detect by | Run one test file | Notes |
|---|---|---|---|
| Python / pytest | `pytest.ini`, `pyproject.toml` `[tool.pytest]`, `conftest.py` | `python -m pytest -q path/to/test_x.py` | use the project's virtualenv; `-p no:cacheprovider` keeps the tree clean |
| Python / unittest | `test_*.py` without pytest config | `python -m unittest path.to.test_x` | |
| JavaScript, TypeScript / Jest | `jest.config.*`, `"jest"` in `package.json` | `npx jest --ci path/to/x.test.ts` | |
| JavaScript, TypeScript / Vitest | `vitest.config.*`, `vite.config.*` with test | `npx vitest run path/to/x.test.ts` | |
| Node built-in runner | `node --test` in scripts | `node --test path/to/x.test.mjs` | |
| Go | `go.mod` | `go test ./pkg/... -run TestName` | |
| Rust | `Cargo.toml` | `cargo test test_name` | |
| Java, Kotlin / Gradle | `build.gradle(.kts)` | `./gradlew test --tests 'pkg.ClassTest'` | |
| Java / Maven | `pom.xml` | `mvn -q test -Dtest=ClassTest` | |
| C# / .NET | `*.csproj`, `*.sln` | `dotnet test --filter FullyQualifiedName~Name` | |
| PHP / PHPUnit | `phpunit.xml` | `vendor/bin/phpunit path/to/XTest.php` | |
| Ruby / RSpec | `spec/`, `.rspec` | `bundle exec rspec spec/x_spec.rb` | |
| Ruby / Minitest | `test/` | `ruby -Itest test/x_test.rb` | |
| Swift | `Package.swift` | `swift test --filter Name` | |
| Dart, Flutter | `pubspec.yaml` | `dart test path` / `flutter test path` | |
| Elixir | `mix.exs` | `mix test path/to/x_test.exs` | |
| Shell scripts | `*.sh` | a small test that runs the script in a temporary folder (bats, or the project's main language) | never against real systems |

If the project's runner is not installed on this machine (for example no `pytest`), write the test for a runner that is available (`python3 -m unittest`, `node --test`) rather than giving up; never install one.

When no test can run here (native mobile code, firmware, a hardware or vendor dependency, a missing toolchain): say so in the verdict, confirm only from code evidence, and mark `red_test: null` with the reason. Never install a toolchain or package to make a test run.

When the packet has a **Sandbox** section, run every test through `vmd exec -- <command>` (the packet gives the full path); the container has no network and a read-only project, so install nothing and write only under `.vmd/tmp/`. Record the test command itself, without `vmd exec --`, as `command`.

Databases: use an in-memory or throwaway instance the project's own test setup creates. Never a shared or real database.
