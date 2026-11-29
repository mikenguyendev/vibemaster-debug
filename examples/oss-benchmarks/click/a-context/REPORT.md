# VibeMaster Debug report

Coverage: 20 of 20 planned ranges have a verdict (complete). 24 ranges were deferred by the budget and NOT reviewed. Spend recorded: 26813233 tokens, USD 7.52 over 35 agent runs. See `vmd spend`.

Claims: 30 (0 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 0 | 1 | 22 | 1 |
| awaiting_proof | 0 | 0 | 0 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 2 | 0 |
| rejected | 0 | 0 | 3 | 1 |
| unverified | 0 | 0 | 0 | 0 |

Proof: `driver`. Of 21 red tests the verifiers reported, the driver ran each and saw 21 fail with the claimed assertion; 0 claims were refuted (listed below).

`confirmed` at medium or high has a failing test that the driver ran and saw fail, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_proof`: run `vmd prove --all`. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Proof | Location | Title |
|---|---|---|---|---|---|---|
| U018-01 | confirmed | medium | red_test | driver-observed | `src/click/core.py:3261` | Explicit is_flag=False without flag_value or default now lets the parser omit the value, so a missing or dash-prefixed value is silently accepted or rejected |
| U004-01 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:140` | next(bar) on a terminal never advances pos, so the bar stays at 0% until the iterator is exhausted |
| U004-02 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:216` | format_bar raises IndexError on an indeterminate bar when update(0) is called after the first second and update_min_steps is 0 |
| U005-01 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:515` | get_pager_file replaces the caller's exception with a BrokenPipeError that _pipepager then swallows, so the original error disappears |
| U005-02 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:467` | An unbalanced quote in PAGER raises an uncaught ValueError from shlex.split on a terminal |
| U005-03 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:540` | _less_uses_raw_mode treats any short option containing the letter r as a raw-mode request, including option arguments |
| U006-01 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:959` | raw_terminal swallows termios.error before its yield, so getchar() fails with a RuntimeError instead of the real error |
| U006-02 | confirmed | low | red_test | driver-observed | `src/click/_termui_impl.py:964` | POSIX getchar decodes each 32-byte os.read chunk separately, so a UTF-8 character split across two reads is replaced by U+FFFD |
| U006-03 | needs_owner | low |  |  | `src/click/_termui_impl.py:728` | edit_files splits the editor command with POSIX shlex on Windows, so an unquoted backslash path in VISUAL or EDITOR is mangled |
| U008-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:147` | batch() silently drops trailing values from an envvar with multiple=True and nargs>1, so no usage error is raised |
| U009-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:590` | Context.__exit__ skips pop_context() when a teardown callback raises, leaving a stale context on the thread-local stack |
| U010-01 | rejected | low |  |  | `src/click/core.py:949` | Context.forward() passes every caller parameter to the target command, even those the target does not declare, so the target callback raises TypeError |
| U011-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:1238` | Cached help option ignores ctx.help_option_names, so the first invocation's help flags stick to the command object |
| U011-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:1273` | Short help shows text after a form feed that the full help page hides |
| U012-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:1625` | Command.main swallows a broken-pipe OSError in non-standalone mode and calls sys.exit instead of propagating it |
| U012-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:1681` | isinstance and issubclass against a user subclass of the deprecated _BaseCommand match every Command |
| U013-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:1774` | Group constructor accepts a group as a subcommand of a chain group, skipping the nested-chain check that add_command enforces |
| U014-01 | rejected | low |  |  | `src/click/core.py:2207` | Shell completion of a CommandCollection in chain mode raises RuntimeError when a source contains a group |
| U014-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:2134` | 'Did you mean' suggestions for an unknown command ignore commands that come only from CommandCollection sources |
| U016-01 | rejected | low |  |  | `src/click/core.py:2705` | A string default_map value is not split for multiple=True options, unlike the same value from an environment variable |
| U019-01 | confirmed | low | red_test | driver-observed | `src/click/core.py:3790` | Non-boolean flag without flag_value: an envvar that reads as true leaves the value UNSET, so the callback receives None instead of the activation value |
| U019-02 | confirmed | low | red_test | driver-observed | `src/click/core.py:3797` | Multiple option with nargs > 1 read from an envvar silently drops trailing values when their count is not a multiple of nargs |
| U020-01 | needs_owner | low |  |  | `src/click/core.py:3854` | A multiple option with prompt=True rejects every typed value, so the prompt loops until the user enters nothing |
| U020-02 | confirmed | low |  |  | `src/click/core.py:3840` | A multiple option with prompt_required=False that is passed without a value uses the flag activation value instead of prompting |
| U020-03 | confirmed | low |  |  | `src/click/core.py:3934` | A required argument whose type returns a bracketed metavar is shown as optional |
| U029-01 | confirmed | low | red_test | driver-observed | `src/click/shell_completion.py:769` | After a "--" marker, an incomplete "--name=value" is still split and completed as an option value |
| U037-01 | confirmed | low | red_test | driver-observed | `src/click/types.py:645` | Bounded FloatRange accepts NaN because every comparison with NaN is False |
| U037-02 | confirmed | low | red_test | driver-observed | `src/click/types.py:690` | Unbounded IntRange/FloatRange shows 'x<=None' in help text and repr |
| U009-02 | confirmed | info |  |  | `src/click/core.py:253` | Context docstring says info_name for subcommands is 'the name of the script', which is wrong |
| U037-03 | rejected | info |  |  | `src/click/types.py:545` | DateTime.convert raises an uncaught TypeError for a date object (not str or datetime) |
