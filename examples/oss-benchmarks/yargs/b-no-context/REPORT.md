# VibeMaster Debug report

Coverage: 43 of 43 planned ranges have a verdict (complete). Spend recorded: 37079934 tokens, USD 8.54 over 39 agent runs. See `vmd spend`.

Claims: 39 (1 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 0 | 7 | 30 | 1 |
| awaiting_proof | 0 | 0 | 0 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 0 | 0 |
| unverified | 0 | 0 | 0 | 0 |

Proof: `driver`. Of 34 red tests the verifiers reported, the driver ran each and saw 34 fail with the claimed assertion; 0 claims were refuted (listed below).

`confirmed` at medium or high has a failing test that the driver ran and saw fail, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_proof`: run `vmd prove --all`. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Proof | Location | Title |
|---|---|---|---|---|---|---|
| U004-01 | confirmed | medium | red_test | driver-observed | `lib/command.ts:139` | A command registered with several names and a {builder, handler} definition loses its builder and handler |
| U007-01 | confirmed | medium | red_test | driver-observed | `lib/completion.ts:377` | Generated completion script prefixes an absolute .js entry path with './', producing a path that does not exist |
| U008-01 | confirmed | medium | red_test | driver-observed | `lib/middleware.ts:98` | Coerce middleware stops running after the first parse of the same yargs instance |
| U012-01 | confirmed | medium | red_test | driver-observed | `lib/validation.ts:276` | limitedChoices rejects a valid value when the choices are strings and the parser has converted the input to a number |
| U012-02 | confirmed | medium | red_test | driver-observed | `lib/validation.ts:406` | conflicts() fires when the other option only has a default value, even though the user did not pass it |
| U013-01 | confirmed | medium | red_test | driver-observed | `lib/validation.ts:406` | An option with a default value counts as set, so passing only its conflicting partner fails with 'mutually exclusive' |
| U023-01 | confirmed | medium | red_test | driver-observed | `lib/utils/maybe-async-result.ts:19` | Async check() failure skips yargs error handling and surfaces as an unhandled rejection instead of the usage message |
| U003-01 | confirmed | low | red_test | driver-observed | `lib/argsert.ts:65` | An explicit undefined in a non-trailing optional argument makes argsert warn, though the public typed signature allows it |
| U004-02 | confirmed | low | red_test | driver-observed | `lib/command.ts:139` | An empty array of command names is accepted silently and registers nothing |
| U006-02 | confirmed | low | red_test | driver-observed | `lib/completion-templates.ts:17` | Install path is inserted unquoted into the shell completion templates, so a path containing a space is word-split |
| U007-02 | confirmed | low | red_test | driver-observed | `lib/completion.ts:295` | Single-letter boolean options get a '-no-<key>' completion, which the parser does not accept as a negation |
| U007-03 | confirmed | low | red_test | driver-observed | `lib/completion.ts:35` | indexAfterLastReset is never cleared, so an earlier command-builder completion skews positional choice lookup in later completions |
| U008-02 | confirmed | low | red_test | driver-observed | `lib/middleware.ts:80` | Reusing one middleware function as global and command middleware overwrites its applyBeforeValidation flag |
| U008-03 | confirmed | low | red_test | driver-observed | `lib/completion.ts:429` | Completion functions with a default parameter are classified as synchronous by Function.length |
| U009-01 | confirmed | low | red_test | driver-observed | `lib/usage.ts:40` | showHelpOnFail(false) set inside a subcommand builder stays in effect for later top-level failures on the same yargs instance |
| U010-01 | confirmed | low | red_test | driver-observed | `lib/usage.ts:473` | help() rewrites $0 in stored examples in place, so a later scriptName() change is not shown in the examples |
| U010-02 | confirmed | low | red_test | driver-observed | `lib/usage.ts:694` | showVersion() prints the text 'undefined' when no version string is set |
| U012-03 | confirmed | low | red_test | driver-observed | `lib/validation.ts:402` | conflicting() throws a TypeError for any argument named after an Object.prototype member such as --constructor or --toString |
| U012-04 | confirmed | low | red_test | driver-observed | `lib/validation.ts:362` | Multiple failed implications are joined with no line break, so they appear on one line |
| U012-05 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1149` | Validation state is not restored when a command handler throws, so a command's conflicts() leaks into later parses on the same instance |
| U013-02 | confirmed | low | red_test | driver-observed | `lib/validation.ts:415` | Under strip-dashed, camelCase-declared conflicting options report the same failure twice |
| U013-03 | confirmed | low | red_test | driver-observed | `lib/validation.ts:461` | conflicts() called during a parse is not undone at the end of that parse because freeze and unfreeze keep the same object |
| U015-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:649` | demand() silently discards its message when max is passed as undefined |
| U015-02 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:612` | demandCommand() throws a YError when max is passed explicitly as undefined |
| U017-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1121` | parse() does not unwind its frozen state when the parse throws synchronously |
| U017-02 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1130` | Parse callback is invoked a second time with the error when it throws on the async success path |
| U017-03 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1159` | parseAsync() throws synchronously instead of returning a rejected promise on a parse error |
| U018-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1705` | alias() and choices() throw a TypeError for option names that match Object.prototype members such as constructor or toString |
| U018-02 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:1613` | With parserConfiguration 'populate--', positional numbers before '--' stay strings while the same positionals are numbers without it |
| U020-01 | confirmed | low | red_test | driver-observed | `lib/yargs-factory.ts:2273` | With strictCommands and strictOptions, an unknown option overwrites the unknown-command error handed to the parse callback |
| U021-01 | confirmed | low |  |  | `lib/platform-shims/browser.mjs:28` | Browser shim's inspect returns undefined (console.log), so the 'No command name given' error reads 'module: undefined' and logs to the console |
| U021-02 | confirmed | low |  |  | `lib/utils/apply-extends.ts:61` | Browser shim's path object has no resolve(), so a config 'extends' path throws a TypeError instead of a clear error |
| U021-03 | confirmed | low |  |  | `lib/platform-shims/deno.ts:32` | Deno shim derives __dirname from a percent-encoded URL pathname, so the locales directory is wrong when yargs runs from a path with spaces or non-ASCII characters |
| U023-02 | confirmed | low | red_test | driver-observed | `lib/utils/apply-extends.ts:38` | config(object) deletes 'extends' from the caller's object, so reusing that object silently drops the inherited config |
| U023-03 | confirmed | low | red_test | driver-observed | `lib/utils/apply-extends.ts:47` | A circular-extends error leaves module-level state behind, so a later valid extends in the same process is rejected as circular |
| U023-04 | confirmed | low | red_test | driver-observed | `lib/utils/apply-extends.ts:21` | A module-name 'extends' is resolved from the yargs install location, and a failed lookup is ignored silently |
| U023-05 | confirmed | low | red_test | driver-observed | `lib/utils/apply-extends.ts:16` | A non-string 'extends' value discards every other key in the config |
| U022-01 | confirmed | info |  |  | `lib/typings/common-types.ts:124` | PlatformShim.readdirSync is typed as an array of arrays, but every implementation returns a flat list of file names |
