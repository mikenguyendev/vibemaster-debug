import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


class T(unittest.TestCase):
    def test_01_explicit_is_flag_false_requires_argument(self):
        @click.command()
        @click.option("--name", is_flag=False)
        @click.option("--other", is_flag=True)
        def cmd(name, other):
            click.echo(f"name={name!r} other={other!r}")

        for args in (["--name"], ["--name", "--other"]):
            r = CliRunner().invoke(cmd, args)
            self.assertIn(
                "requires an argument",
                r.output,
                f"is_flag=False option without value silently accepted for {args}: {r.output!r}",
            )

    def test_02_empty_prompt_does_not_prompt(self):
        @click.command()
        @click.option("--name", prompt="")
        def cmd(name):
            click.echo(f"name={name!r}")

        r = CliRunner().invoke(cmd, [], input="abc\n")
        self.assertNotIn(
            "name='abc'",
            r.output,
            f"prompt='' prompted although docs say only non-empty string prompts: {r.output!r}",
        )


if __name__ == "__main__":
    unittest.main()
