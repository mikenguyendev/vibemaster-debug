import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner

cli = click.Group()


@cli.command()
@click.option("-a")
@click.pass_context
def first(ctx, a):
    # Target accepts only 'a', not the caller's 'b'
    click.echo(f"first a={a!r}")


@cli.command()
@click.option("-a")
@click.option("-b")
@click.pass_context
def second(ctx, a, b):
    ctx.forward(first)


r = CliRunner().invoke(cli, ["second", "-a", "foo", "-b", "bar"])
print("exit:", r.exit_code)
print("output:", r.output)
print("exception:", repr(r.exception))
