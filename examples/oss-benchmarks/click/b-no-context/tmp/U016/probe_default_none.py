import click
from click.testing import CliRunner


@click.command()
@click.option("--token", required=True, default=None)
def opt_single(token):
    click.echo(f"RAN token={token!r}")


@click.command()
@click.argument("name", required=True, default=None)
def arg_single(name):
    click.echo(f"RAN name={name!r}")


@click.command()
@click.option("--pair", nargs=2, required=True, default=None)
def opt_pair(pair):
    click.echo(f"RAN pair={pair!r}")


r = CliRunner()
for c, args in [(opt_single, []), (arg_single, []), (opt_pair, [])]:
    res = r.invoke(c, args)
    exc = res.exception
    if exc is not None and isinstance(exc, SystemExit):
        exc = None
    print(c.name, args, "exit", res.exit_code, "|", res.output.strip().replace("\n", " / "), "| exc", repr(exc))
