import sys
import unittest

sys.path.insert(0, "src")
import click
from click.testing import CliRunner


class T(unittest.TestCase):
    def test_envvar_odd_token_count_not_dropped(self):
        @click.command()
        @click.option("--pair", nargs=2, multiple=True, envvar="PAIRS")
        def cli(pair):
            click.echo(repr(pair))

        res = CliRunner().invoke(cli, [], env={"PAIRS": "a b c"})
        self.assertNotEqual(
            res.exit_code, 0, "envvar token 'c' silently dropped: " + res.output.strip()
        )

    def test_nested_chain_message_no_double_space(self):
        @click.group(chain=True)
        def base():
            pass

        @click.group()
        def src():
            pass

        @src.group()
        def inner():
            pass

        cc = click.CommandCollection(name="cc", sources=[src], chain=True)
        ctx = click.Context(cc)
        with self.assertRaises(RuntimeError) as cm:
            cc.get_command(ctx, "inner")
        self.assertNotIn("  ", str(cm.exception), "double space in nested chain message")


if __name__ == "__main__":
    unittest.main()
