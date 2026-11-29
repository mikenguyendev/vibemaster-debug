import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))
import click
from click.testing import CliRunner


@click.group(invoke_without_command=True)
@click.option("--verbose", is_flag=True)
@click.pass_context
def cli(ctx, verbose):
    ctx.forward(child)


@cli.command()
def child():
    click.echo("child ran")


r = CliRunner().invoke(cli, [])
print(r.exit_code, repr(r.exception))
