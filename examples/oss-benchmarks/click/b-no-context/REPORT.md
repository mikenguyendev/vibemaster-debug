# VibeMaster Debug report

Coverage: 20 of 20 planned ranges have a verdict (complete). 24 ranges were deferred by the budget and NOT reviewed. Spend recorded: 22035555 tokens, USD 6.00 over 34 agent runs. See `vmd spend`.

Claims: 23 (1 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 0 | 0 | 20 | 0 |
| awaiting_proof | 0 | 0 | 0 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 1 | 1 |
| unverified | 0 | 0 | 0 | 0 |

Proof: `driver`. Of 19 red tests the verifiers reported, the driver ran each and saw 19 fail with the claimed assertion; 0 claims were refuted (listed below).

`confirmed` at medium or high has a failing test that the driver ran and saw fail, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_proof`: run `vmd prove --all`. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Proof | Location | Title |
|---|---|---|---|---|---|---|
| U004-01 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:134` | next(bar) on a tty progress bar never advances pos, so the bar stays at 0% |
| U005-01 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:467` | A malformed PAGER value with an unbalanced quote makes the pager helper raise ValueError instead of falling back |
| U005-02 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:540` | _less_uses_raw_mode reads any 'r' in an attached short-option argument as a raw-mode request |
| U005-03 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:597` | _pipepager swallows any BrokenPipeError raised inside the caller's block, including errors that are not from the pager |
| U006-01 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:728` | Editor.edit_files lets shlex.split's ValueError escape instead of raising ClickException for a malformed editor command |
| U008-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:147` | batch() silently drops trailing values when an envvar with nargs>1 and multiple=True has a token count that is not a multiple of nargs |
| U008-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:93` | Nested chain-mode error message contains a double space before the group name |
| U009-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:590` | Context.__exit__ leaves the context on the thread-local stack when a close callback raises |
| U010-01 | rejected | low |  |  | `src/click/core.py:949` | Context.forward() passes every parent parameter to the target command, so a target that does not declare them raises TypeError although the docstring says it fills in only what the target expects |
| U011-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:1229` | Command.get_help_option caches the help option across contexts, so a shared command ignores the help_option_names of a later parent group |
| U013-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:1774` | Group constructor accepts a nested group in chain mode, bypassing the guard that add_command enforces |
| U014-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:2122` | Unknown-command error names the normalized token instead of the token the user typed |
| U018-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:3260` | An explicit is_flag=False option without a default silently accepts a missing value (None) instead of raising 'requires an argument' |
| U018-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:3175` | An empty-string prompt is treated as a real prompt, although the docstring says only a non-empty string prompts |
| U020-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:3937` | A required DateTime argument is shown in usage and error text with optional-looking brackets, unlike a required Choice argument |
| U029-01 | confirmed | low | red_test | driver-observed | `src/click/shell_completion.py:777` | Option-value completion is offered for an option-like token that sits after the "--" separator, where Click treats it as a positional value |
| U032-01 | confirmed | low | red_test | driver-observed | `src/click/termui.py:747` | style() drops bold when the caller also passes dim=False, because SGR 22 cancels both bold and dim |
| U032-02 | confirmed | low | red_test | driver-observed | `src/click/termui.py:1009` | pause(err=True) checks stdout, not stderr, so the prompt is skipped when only stdout is redirected |
| U032-03 | confirmed | low |  |  | `src/click/termui.py:819` | edit() bytes overload documents require_save default False, but the implementation default is True |
| U037-01 | confirmed | low | red_test | driver-observed | `src/click/types.py:645` | FloatRange accepts NaN as in range because every NaN comparison is False |
| U037-02 | confirmed | low | red_test | driver-observed | `src/click/types.py:490` | Choice.shell_complete compares the raw typed prefix against normalized choices, so a full valid token is not completed when token_normalize_func is set |
| U013-01 | rejected | info |  |  | `src/click/core.py:2046` | Group result callback raises TypeError when a group option has the same name as the callback's first parameter |
