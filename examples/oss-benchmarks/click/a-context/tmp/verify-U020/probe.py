import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner


@click.command()
@click.option("--tag", multiple=True, prompt=True)
def a(tag):
    click.echo(repr(tag))


r = CliRunner().invoke(a, [], input="a\n")
print("A", r.exit_code, repr(r.output))


@click.command()
@click.option("--name", multiple=True, prompt=True, prompt_required=False)
def b(name):
    click.echo(repr(name))


r = CliRunner().invoke(b, ["--name"], input="x\n")
print("B", r.exit_code, repr(r.output), r.exception)


@click.command()
@click.option("--name", prompt=True, prompt_required=False)
def b2(name):
    click.echo(repr(name))


r = CliRunner().invoke(b2, ["--name"], input="x\n")
print("B2", r.exit_code, repr(r.output))


@click.command()
@click.argument("when", type=click.DateTime(["%Y-%m-%d"]))
def c(when):
    pass


r = CliRunner().invoke(c, ["--help"])
print("C", r.output)
