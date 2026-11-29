import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
from click.shell_completion import ShellComplete


def cands(cli, args, incomplete):
    comp = ShellComplete(cli, {}, cli.name, "_CLICK_COMPLETE")
    return [c.value for c in comp.get_completions(args, incomplete)]


@click.command()
@click.option("--name")
@click.argument("a", nargs=-1, type=click.Choice(["alpha", "beta"]))
def cli(name, a):
    pass


class T(unittest.TestCase):
    def test_parsing_treats_name_as_positional_after_double_dash(self):
        ctx = cli.make_context("cli", ["--", "--name"], resilient_parsing=True)
        # --name was not parsed as an option after "--"
        self.assertIsNone(ctx.params["name"])
        self.assertEqual(ctx.get_parameter_source("a").name, "COMMANDLINE")

    def test_control_positional_completion_after_double_dash(self):
        self.assertEqual(cands(cli, ["--"], ""), ["alpha", "beta"])

    def test_completion_after_double_dash(self):
        got = cands(cli, ["--", "--name"], "")
        self.assertEqual(
            got,
            ["alpha", "beta"],
            "U029: word after '-- --name' got option-value completion instead of positional choices",
        )


if __name__ == "__main__":
    unittest.main()
