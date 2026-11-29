import os
import sys

sys.path.insert(0, "src")
import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


@click.command()
@click.option("--pair", nargs=2, multiple=True, envvar="PAIR")
def multi_pair(pair):
    click.echo(repr(pair))


@click.command()
@click.option("--pair", nargs=2, envvar="PAIR2")
def single_pair(pair):
    click.echo(repr(pair))


r = CliRunner()
os.environ["PAIR"] = "a b c"
res = r.invoke(multi_pair, [])
print("multi nargs=2 'a b c':", res.output.strip(), repr(res.exception))
os.environ["PAIR2"] = "a b c"
res = r.invoke(single_pair, [])
print("single nargs=2 'a b c':", res.output.strip(), repr(res.exception))
