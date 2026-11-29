import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
from click.testing import CliRunner


@click.command()
@click.option("--tag", multiple=True, envvar="U016_TAG")
def cli(tag):
    click.echo(repr(tag))


@click.command()
@click.option("--tag", multiple=True, default="a")
def cli_plain_default(tag):
    click.echo(repr(tag))


class DefaultMapMultiple(unittest.TestCase):
    def test_envvar_string_is_split(self):
        r = CliRunner().invoke(cli, [], env={"U016_TAG": "a b"})
        self.assertEqual(r.exit_code, 0, r.output)
        self.assertEqual(r.output.strip(), repr(("a", "b")))

    def test_plain_default_string(self):
        r = CliRunner().invoke(cli_plain_default, [])
        print("plain default=:", r.exit_code, r.output.strip())

    def test_default_map_string_is_split_like_envvar(self):
        r = CliRunner().invoke(cli, [], default_map={"tag": "a b"})
        last = r.output.strip().splitlines()[-1] if r.output.strip() else ""
        self.assertEqual(
            r.exit_code,
            0,
            "default_map string for multiple=True option was not split like envvar: "
            + last,
        )
        self.assertEqual(r.output.strip(), repr(("a", "b")))


if __name__ == "__main__":
    unittest.main()
