import sys

sys.path.insert(0, "src")

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


@click.command()
@click.option("--name", prompt="")
def cmd(name):
    click.echo(f"name={name!r}")


r = CliRunner()
res = r.invoke(cmd, [], input="abc\n")
print("no-arg:", res.exit_code, repr(res.output), repr(res.exception))
print("prompt attr:", repr(cmd.params[0].prompt))
