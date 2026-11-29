import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner


@click.command()
def sub():
    click.echo("ran")


root = click.Group(context_settings={"help_option_names": ["-h"]}, commands={"sub": sub})

order = sys.argv[1]
if order == "direct_first":
    r = CliRunner().invoke(sub, ["--help"])
    print("direct sub --help exit", r.exit_code)
r = CliRunner().invoke(root, ["sub", "-h"])
print(order, "| root: sub -h -> exit", r.exit_code, "|", r.output.strip().splitlines()[-1][:80])
