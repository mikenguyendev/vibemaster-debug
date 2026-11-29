import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner

r = CliRunner()


@click.command("sub")
@click.option("--n", default=0)
def sub(n):
    click.echo(f"sub ran n={n}")


@click.command("other")
def other():
    click.echo("other ran")


inner = click.Group("inner", commands=[sub])
outer = click.Group("outer", chain=True, commands=[inner, other])
res = r.invoke(outer, ["inner", "sub", "--n", "2", "other"])
print("chain-with-nested exit", res.exit_code, repr(res.exception), res.output.strip())

# Compare: the same tree assembled with add_command is rejected up front
outer2 = click.Group("outer2", chain=True)
try:
    outer2.add_command(inner)
except RuntimeError as e:
    print("add_command rejects:", e)
