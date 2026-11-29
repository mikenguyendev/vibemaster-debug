"""U008-01: an envvar with multiple=True and nargs=2 silently drops a leftover value."""
import click
from click.testing import CliRunner

@click.command()
@click.option("--pair", nargs=2, multiple=True, envvar="PAIR")
def cli(pair):
    click.echo(repr(pair))

r = CliRunner().invoke(cli, [], env={"PAIR": "a b c"})
print("envvar PAIR='a b c': exit", r.exit_code, "output", r.output.strip())
r2 = CliRunner().invoke(cli, ["--pair", "a", "b", "--pair", "c"])
print("same values on the command line: exit", r2.exit_code, "output", r2.output.strip().splitlines()[-1])
bug = r.exit_code == 0 and "'c'" not in r.output
print("DEFECT PRESENT" if bug else "not reproduced")
raise SystemExit(1 if bug else 0)
