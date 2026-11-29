"""U018-01: an option with explicit is_flag=False and no default accepts a missing value."""
import click
from click.testing import CliRunner

@click.command()
@click.option("--offset", type=int, is_flag=False)
def explicit(offset):
    click.echo(f"offset={offset!r}")

@click.command()
@click.option("--offset", type=int)
def implicit(offset):
    click.echo(f"offset={offset!r}")

for name, cmd in (("is_flag=False", explicit), ("no is_flag", implicit)):
    for args in (["--offset"], ["--offset", "-5"]):
        r = CliRunner().invoke(cmd, args)
        print(f"{name:14} {' '.join(args):14} exit {r.exit_code}: {r.output.strip().splitlines()[-1]}")
a = CliRunner().invoke(explicit, ["--offset"])
b = CliRunner().invoke(implicit, ["--offset"])
bug = a.exit_code != b.exit_code
print("DEFECT PRESENT" if bug else "not reproduced")
raise SystemExit(1 if bug else 0)
