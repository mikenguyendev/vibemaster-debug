import sys

sys.path.insert(0, "src")

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


@click.command()
@click.option("--name", is_flag=False)
@click.option("--other", is_flag=True)
def cmd(name, other):
    click.echo(f"name={name!r} other={other}")


r = CliRunner()
for args in (["--name"], ["--name", "--other"], ["--name", "x"], ["--other"]):
    res = r.invoke(cmd, args)
    print(args, res.exit_code, repr(res.output), repr(res.exception))
