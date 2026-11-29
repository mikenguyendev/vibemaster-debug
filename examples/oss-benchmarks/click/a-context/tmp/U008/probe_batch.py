import click
from click.testing import CliRunner


@click.command()
@click.option("--pair", nargs=2, multiple=True, envvar="PAIR")
def cli(pair):
    click.echo(repr(pair))


r = CliRunner().invoke(cli, [], env={"PAIR": "a b c"}, catch_exceptions=False)
print("envvar a b c ->", r.output.strip(), "exit", r.exit_code)
r = CliRunner().invoke(cli, ["--pair", "a", "b", "--pair", "c"], catch_exceptions=False)
print("cmdline a b, c ->", r.output.strip(), "exit", r.exit_code)
