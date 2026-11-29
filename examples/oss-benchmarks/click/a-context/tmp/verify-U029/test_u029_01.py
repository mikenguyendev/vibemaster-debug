import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
from click.shell_completion import ShellComplete


@click.command()
@click.option("--level", type=click.Choice(["debug", "info"]))
@click.argument("name", type=click.Choice(["alpha", "beta"]))
def cli(level, name):
    pass


def completions(args, incomplete):
    comp = ShellComplete(cli, {}, "cli", "_CLI_COMPLETE")
    return [c.value for c in comp.get_completions(args, incomplete)]


def test_after_double_dash_equals_word_is_argument():
    # Control: after "--" an option-looking word without "=" goes to the argument.
    control = completions(["--"], "--l")
    got = completions(["--"], "--level=")
    print("control:", control, "got:", got)
    assert got != ["debug", "info"], (
        f"after '--', '--level=' was completed as --level option value: {got}"
    )


if __name__ == "__main__":
    test_after_double_dash_equals_word_is_argument()
    print("ok")
