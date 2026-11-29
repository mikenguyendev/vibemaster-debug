import sys
sys.path.insert(0, "<bench>/run-a/src")
import click
from click.testing import CliRunner
import os

r = CliRunner()

# A. multiple option, default_map gives a string
@click.command(context_settings={"default_map": {"tag": "a"}})
@click.option("--tag", multiple=True)
def a(tag):
    click.echo(f"tag={tag!r}")
res = r.invoke(a, [])
print("A multiple + default_map str:", res.exit_code, res.output.strip(), repr(res.exception))

# B. multiple option, default_map gives a list
@click.command(context_settings={"default_map": {"tag": ["a", "b"]}})
@click.option("--tag", multiple=True)
def b(tag):
    click.echo(f"tag={tag!r}")
res = r.invoke(b, [])
print("B multiple + default_map list:", res.exit_code, res.output.strip())

# C. multiple option, envvar with a single value
os.environ["TAGX"] = "a"
@click.command()
@click.option("--tag", multiple=True, envvar="TAGX")
def c(tag):
    click.echo(f"tag={tag!r}")
res = r.invoke(c, [])
print("C multiple + envvar str:", res.exit_code, res.output.strip(), repr(res.exception))

# D. multiple option, default_map str with nargs=1 but a plain (non-multiple) option
@click.command(context_settings={"default_map": {"name": "x y"}})
@click.option("--name")
def d(name):
    click.echo(f"name={name!r}")
res = r.invoke(d, [])
print("D single + default_map str:", res.exit_code, res.output.strip())

# E. required multiple with default_map None
@click.command(context_settings={"default_map": {"tag": None}})
@click.option("--tag", multiple=True, required=True)
def e(tag):
    click.echo(f"tag={tag!r}")
res = r.invoke(e, [])
print("E required multiple + default_map None:", res.exit_code, res.output.strip(), repr(res.exception))
