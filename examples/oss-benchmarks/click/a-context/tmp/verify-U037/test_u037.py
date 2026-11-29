import datetime
import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


class U037(unittest.TestCase):
    def test_01_nan_rejected_by_bounded_float_range(self):
        @click.command()
        @click.option("--ratio", type=click.FloatRange(0.0, 1.0))
        def cli(ratio):
            click.echo(repr(ratio))

        res = CliRunner().invoke(cli, ["--ratio", "nan"])
        self.assertNotEqual(
            res.exit_code, 0, f"FloatRange(0,1) accepted NaN: output={res.output!r}"
        )

    def test_02_unbounded_range_no_none_in_help(self):
        @click.command()
        @click.option("--n", type=click.IntRange())
        def cli(n):
            pass

        out = CliRunner().invoke(cli, ["--help"]).output
        self.assertNotIn("None", out, f"unbounded IntRange help shows None: {out!r}")
        self.assertNotIn("None", repr(click.IntRange()), repr(click.IntRange()))

    def test_03_date_default(self):
        @click.command()
        @click.option(
            "--day", type=click.DateTime(), default=datetime.date(2020, 1, 1)
        )
        def cli(day):
            pass

        res = CliRunner().invoke(cli, [])
        print("03:", res.exit_code, repr(res.exception))


if __name__ == "__main__":
    unittest.main()
