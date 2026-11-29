"""U037-01: a bounded FloatRange accepts NaN."""
import click
from click.testing import CliRunner

@click.command()
@click.option("--ratio", type=click.FloatRange(0.0, 1.0))
def cli(ratio):
    click.echo(repr(ratio))

r = CliRunner().invoke(cli, ["--ratio", "nan"])
print("exit", r.exit_code, "output", r.output.strip())
bug = r.exit_code == 0
print("DEFECT PRESENT" if bug else "not reproduced: NaN rejected")
raise SystemExit(1 if bug else 0)
