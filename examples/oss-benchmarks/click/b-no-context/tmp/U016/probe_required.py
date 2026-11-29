import click
from click.testing import CliRunner


@click.command()
@click.option("--pair", nargs=2, required=True)
def cmd(pair):
    click.echo(f"RAN pair={pair!r}")


@click.command()
@click.option("--tags", multiple=True, required=True)
def cmd3(tags):
    click.echo(f"RAN3 tags={tags!r}")


r = CliRunner()
for c, args in [(cmd, []), (cmd3, []), (cmd, ["--pair", "a", "b"])]:
    res = r.invoke(c, args)
    exc = res.exception
    if exc is not None and isinstance(exc, SystemExit):
        exc = None
    print(c.name, args, "exit", res.exit_code, "|", res.output.strip().replace("\n", " / "), "| exc", repr(exc))
