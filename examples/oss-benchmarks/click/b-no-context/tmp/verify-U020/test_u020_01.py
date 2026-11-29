import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))
import click
from click.testing import CliRunner

@click.command()
@click.argument("when", type=click.DateTime(formats=["%Y-%m-%d"]))
def dt(when): pass

@click.command()
@click.argument("pick", type=click.Choice(["a", "b"]))
def ch(pick): pass

r = CliRunner()
o1 = r.invoke(dt, []).output
o2 = r.invoke(ch, []).output
print(o1); print(o2)
assert "Missing argument '[%Y-%m-%d]'" not in o1, "required DateTime argument rendered with optional-looking brackets: [%Y-%m-%d]"
