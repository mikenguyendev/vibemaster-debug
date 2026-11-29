import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
from click.testing import CliRunner


class TestU037(unittest.TestCase):
    def test_floatrange_rejects_nan(self):
        @click.command()
        @click.option("--p", type=click.FloatRange(0.0, 1.0))
        def cli(p):
            click.echo(f"VALUE={p!r}")

        result = CliRunner().invoke(cli, ["--p", "nan"])
        self.assertNotEqual(
            result.exit_code,
            0,
            f"FloatRange(0.0, 1.0) accepted NaN as in range: {result.output.strip()}",
        )

    def test_choice_completion_with_token_normalize_func(self):
        ctx = click.Context(click.Command("c"), token_normalize_func=str.lower)
        choice = click.Choice(["red", "green"])
        param = click.Option(["--color"], type=choice)
        self.assertEqual(choice.convert("RED", param, ctx), "red")
        items = [c.value for c in choice.shell_complete(ctx, param, "RED")]
        self.assertEqual(
            items, ["red"], "completion of 'RED' found nothing though convert accepts it"
        )


if __name__ == "__main__":
    unittest.main()
