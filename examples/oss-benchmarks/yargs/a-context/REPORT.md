# VibeMaster Debug report

Coverage: 43 of 43 planned ranges have a verdict (complete). Spend recorded: 36951947 tokens, USD 8.80 over 41 agent runs. See `vmd spend`.

Claims: 37 (0 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 0 | 6 | 24 | 3 |
| awaiting_proof | 0 | 0 | 0 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 1 | 0 |
| rejected | 0 | 0 | 1 | 2 |
| unverified | 0 | 0 | 0 | 0 |

Proof: `driver`. Of 23 red tests the verifiers reported, the driver ran each and saw 23 fail with the claimed assertion; 0 claims were refuted (listed below).

`confirmed` at medium or high has a failing test that the driver ran and saw fail, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_proof`: run `vmd prove --all`. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Proof | Location | Title |
|---|---|---|---|---|---|---|
| U006-01 | confirmed | medium | red_test | driver-observed | `lib/command.ts:816` | A CommandBuilderDefinition without a `builder` property is misdetected as an options object, so its handler never runs and parsing throws |
| U008-01 | confirmed | medium | red_test | driver-observed | `lib/middleware.ts:97` | Coerce middleware is marked applied once and never runs again on later parses of the same yargs instance |
| U012-01 | confirmed | medium | red_test | driver-observed | `lib/validation.ts:276` | limitedChoices rejects a valid numeric-looking value when the choices are strings, e.g. choices ['1','2'] with --level 1 |
| U019-01 | confirmed | medium | red_test | driver-observed | `lib/yargs-factory.ts:2228` | Async before-validation middleware skips `--` handling and positional-number parsing |
| U021-02 | confirmed | medium | red_test | driver-observed | `lib/platform-shims/esm.mjs:33` | mainFilename is a directory path, so pkgUp strips the dot-suffix of a project folder name and searches from its parent |
| U023-01 | confirmed | medium | red_test | driver-observed | `lib/utils/apply-extends.ts:21` | Module-form extends is resolved from yargs' own install location, so a config package the project depends on can be silently ignored |
| U003-01 | rejected | low |  |  | `lib/argsert.ts:38` | argsert counts trailing undefined arguments toward arity and warns, although it strips them just before |
| U004-01 | confirmed | low | red_test | driver-observed | `lib/command.ts:251` | Default command is skipped when a command is named 'null': runCommand(null) looks up handlers['null'] |
| U004-02 | confirmed | low | red_test | driver-observed | `lib/command.ts:316` | Async builder that returns a different yargs instance leads to a TypeError, while the sync builder path ignores the returned instance |
| U005-01 | confirmed | low | red_test | driver-observed | `lib/command.ts:497` | A help-only parse returns before the command context is popped, so the next parse on the same instance sees a stale command name |
| U006-02 | confirmed | low | red_test | driver-observed | `lib/completion-templates.ts:17` | Generated shell completion scripts insert the program path unquoted, so a path containing spaces (or a single quote, for fish) silently breaks completion |
| U007-01 | confirmed | low | red_test | driver-observed | `lib/completion.ts:158` | Tab completion of an option with non-string choices throws TypeError (c.replace is not a function) and rejects the completion call |
| U007-02 | confirmed | low | red_test | driver-observed | `lib/completion.ts:101` | Command descriptions containing a newline are not cleaned for zsh/fish, so one command becomes two broken completion candidates |
| U009-01 | confirmed | low | red_test | driver-observed | `lib/usage.ts:40` | showHelpOnFail(false) set inside a subcommand builder is not restored after the subcommand, so later top-level failures lose their help output |
| U011-01 | confirmed | low | red_test | driver-observed | `lib/usage.ts:329` | Help output lists an option twice when its group also names one of its aliases |
| U013-01 | confirmed | low | red_test | driver-observed | `lib/validation.ts:461` | freeze()/unfreeze() keep references, so a command builder's conflicts() leaks into the parent's validation state |
| U013-02 | confirmed | low | red_test | driver-observed | `lib/validation.ts:425` | With strip-dashed enabled, a conflict declared with camelCase names is reported twice |
| U015-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:648` | An explicit undefined max in demand() or demandCommand() discards the custom message passed after it |
| U016-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:966` | option(key, null) throws a raw TypeError because a null definition is not replaced by {} |
| U017-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1121` | A synchronous parse() that throws skips kUnfreeze and the parsed restore, leaking the frozen snapshot |
| U017-02 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1129` | An exception thrown by the parse callback on success is passed back to the same callback a second time |
| U018-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1705` | Option names that match Object.prototype members (e.g. 'constructor', 'toString') make alias/choices throw a TypeError |
| U019-02 | confirmed | low |  |  | `lib/yargs-factory.ts:1944` | showHiddenOpt is dropped on every reset, so --show-hidden stops revealing hidden options in subcommand help |
| U019-03 | confirmed | low |  |  | `lib/yargs-factory.ts:2177` | Completion branch passes the inverted populate-- flag to kPostProcess |
| U021-01 | needs_owner | low |  |  | `lib/platform-shims/browser.mjs:48` | Browser shim's no-op exit() lets parse() return argv after a failed demanded-option or validation check |
| U021-03 | confirmed | low |  |  | `lib/platform-shims/browser.mjs:35` | Browser shim has no path.resolve, so .config({extends: './x.json'}) throws a TypeError from config() |
| U021-04 | confirmed | low |  |  | `lib/platform-shims/deno.ts:76` | Deno shim's getCallerFile returns undefined, so commandDir() fails with a raw TypeError from path.dirname |
| U021-05 | confirmed | low |  |  | `lib/platform-shims/deno.ts:32` | Deno locale directory is built from URL.pathname, which is percent-encoded and not a filesystem path |
| U021-06 | confirmed | low |  |  | `lib/platform-shims/browser.mjs:28` | Browser shim's inspect is console.log, so the 'No command name given' error reads 'module: undefined' |
| U021-07 | confirmed | low |  |  | `lib/platform-shims/browser.mjs:51` | Browser shim's nextTick uses window.setTimeout, so promise-based completion fails outside a window |
| U023-02 | confirmed | low | red_test | driver-observed | `lib/utils/apply-extends.ts:21` | Nested relative extends inside a module-form base config resolves against a file:// URL string and fails with ENOENT |
| U023-03 | confirmed | low | red_test | driver-observed | `lib/utils/apply-extends.ts:33` | previouslyVisitedConfigs is not cleared when applyExtends throws, so a later call for the same path reports a false circular-extends error |
| U005-02 | rejected | info |  |  | `lib/command.ts:555` | Positional values written after -- are not bound to command positionals, so 'deploy -- prod' reports a missing required argument |
| U008-02 | rejected | info |  |  | `lib/completion.ts:426` | Completion function arity is read from Function.length, so a defaulted done parameter makes an async completion function be treated as synchronous |
| U019-04 | confirmed | info |  |  | `lib/yargs-factory.ts:2164` | Completion arguments are wrong when parse() receives a single string |
| U021-08 | confirmed | info |  |  | `lib/platform-shims/deno.ts:6` | Deno shim imports asserts and path from unversioned deno.land/std URLs |
| U022-01 | confirmed | info |  |  | `lib/typings/common-types.ts:121` | PlatformShim.readdirSync is declared to return an array of arrays, but the Node shim returns a flat string array |
