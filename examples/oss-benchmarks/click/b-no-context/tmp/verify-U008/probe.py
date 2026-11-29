import sys

sys.path.insert(0, "src")
import click
from click.testing import CliRunner


@click.command()
@click.option("--pair", nargs=2, multiple=True, envvar="PAIRS")
def cli(pair):
    click.echo(repr(pair))


r = CliRunner()
for v in ["a b c", "a b c d"]:
    res = r.invoke(cli, [], env={"PAIRS": v})
    print(repr(v), res.exit_code, res.output, res.exception)
res = r.invoke(cli, ["--pair", "a", "b", "--pair", "c"])
print("cli", res.exit_code, res.output)
