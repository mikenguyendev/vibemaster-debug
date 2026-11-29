import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))
import click
from click.testing import CliRunner


class TestU013(unittest.TestCase):
    def test_02_constructor_skips_nested_chain_check(self):
        @click.group()
        def inner():
            pass

        @inner.command()
        @click.option("--n")
        def sub(n):
            click.echo("sub ran")

        @click.command()
        def other():
            click.echo("other ran")

        raised = False
        try:
            click.Group("outer", chain=True, commands=[inner, other])
        except RuntimeError:
            raised = True
        self.assertTrue(
            raised,
            "Group(chain=True, commands=[group]) did not raise the RuntimeError that add_command raises",
        )

    def test_01_result_callback_name_collision(self):
        @click.group(invoke_without_command=True)
        @click.option("--result")
        def g(result):
            pass

        @g.result_callback()
        def cb(result, **kw):
            pass

        r = CliRunner().invoke(g, ["--result", "x"])
        print("U013-01 probe:", r.exit_code, repr(r.exception))


if __name__ == "__main__":
    unittest.main()
