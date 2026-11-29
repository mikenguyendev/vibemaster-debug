import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner


@click.command(help="Deletes the cache.\f\nwipe internal state, not for users")
def purge():
    pass


@click.group()
def cli():
    pass


cli.add_command(purge)
r = CliRunner().invoke(cli, ["--help"])
print(r.output)
print("purge.get_short_help_str():", repr(purge.get_short_help_str()))
r2 = CliRunner().invoke(purge, ["--help"])
print("purge page:", r2.output.strip().splitlines()[1:3])
