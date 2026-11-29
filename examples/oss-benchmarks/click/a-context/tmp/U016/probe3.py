import sys
sys.path.insert(0, "<bench>/run-a/src")
import os
import click
from click.testing import CliRunner

r = CliRunner()

# F. multiple argument fed by envvar with one value
os.environ["FILESX"] = "one.txt"
@click.command()
@click.argument("files", nargs=1, multiple=True, envvar="FILESX")
def f(files):
    click.echo(f"files={files!r}")
res = r.invoke(f, [])
print("F multiple argument + envvar:", res.exit_code, res.output.strip(), repr(res.exception))

# G. multiple argument fed by envvar with several values (space separated)
os.environ["FILESX"] = "one.txt two.txt"
res = r.invoke(f, [])
print("G multiple argument + envvar two:", res.exit_code, res.output.strip(), repr(res.exception))

# H. multiple option fed by envvar, single value (for comparison)
os.environ["TAGX"] = "a"
@click.command()
@click.option("--tag", multiple=True, envvar="TAGX")
def h(tag):
    click.echo(f"tag={tag!r}")
res = r.invoke(h, [])
print("H multiple option + envvar:", res.exit_code, res.output.strip(), repr(res.exception))
