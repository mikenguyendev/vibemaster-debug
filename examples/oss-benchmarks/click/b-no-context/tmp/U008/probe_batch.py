import os
import sys

sys.path.insert(0, os.path.join(os.getcwd(), "src"))

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


@click.command()
@click.option("--pair", nargs=2, multiple=True, type=str, envvar="PAIRS")
def cli(pair):
    click.echo(repr(pair))


r = CliRunner()
print("click file:", click.__file__)
print("env 3 tokens:", r.invoke(cli, [], env=dict(PAIRS="a b c")).output)
print("env 4 tokens:", r.invoke(cli, [], env=dict(PAIRS="a b c d")).output)
print("cli 3 tokens:", r.invoke(cli, ["--pair", "a", "b", "--pair", "c"]).output)
