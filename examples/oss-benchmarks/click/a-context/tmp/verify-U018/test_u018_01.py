import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import click
from click.testing import CliRunner


def make_cli():
    @click.command()
    @click.option("--offset", type=int, is_flag=False)
    def cli(offset):
        click.echo(f"offset={offset!r}")

    return cli


def test_missing_value_is_reported():
    result = CliRunner().invoke(make_cli(), ["--offset"])
    assert result.exit_code == 2, (
        f"is_flag=False option without flag_value accepted a missing value: {result.output!r}"
    )
    assert "requires an argument" in result.output


def test_dash_value_is_consumed():
    result = CliRunner().invoke(make_cli(), ["--offset", "-5"])
    assert result.output == "offset=-5\n", (
        f"is_flag=False option did not consume dash-prefixed value: {result.output!r}"
    )
