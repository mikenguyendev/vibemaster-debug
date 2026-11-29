import os
import sys

sys.path.insert(0, os.path.abspath("src"))

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


@click.command()
@click.option("--name", default="x")
def child(name):
    click.echo(f"child name={name}")


@click.group()
@click.option("--verbose", is_flag=True)
@click.pass_context
def cli(ctx, verbose):
    # child does NOT accept --verbose; the docstring says forward fills in
    # only the keyword arguments the other command expects.
    ctx.forward(child)


@click.command()
@click.option("--verbose", is_flag=True)
@click.option("--name", default="x")
def child2(verbose, name):
    click.echo(f"child2 verbose={verbose} name={name}")


@click.group()
@click.option("--verbose", is_flag=True)
@click.pass_context
def cli2(ctx, verbose):
    ctx.forward(child2)


@click.command()
@click.option("--n", type=int, default=3)
def inner(n):
    click.echo(f"inner n={n!r}")


@click.command()
@click.pass_context
def outer(ctx):
    ctx.invoke(inner)
    ctx.invoke(inner, n=5)


cli.add_command(child)
cli2.add_command(child2)

r = CliRunner()
for label, c, args in [
    ("forward-extra-param", cli, ["child"]),
    ("forward-matching", cli2, ["child2"]),
    ("invoke-defaults", outer, []),
]:
    res = r.invoke(c, args, catch_exceptions=True)
    print(label, res.exit_code, repr(res.output), repr(res.exception))
