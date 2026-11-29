import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner
from click._utils import UNSET


@click.command()
@click.option("--x", is_flag=True, type=str, envvar="XFLAG")
def cmd(x):
    click.echo(f"x={x!r} type={type(x).__name__}")


r = CliRunner()
print("cli  :", r.invoke(cmd, ["--x"]).output.strip())
print("env1 :", r.invoke(cmd, [], env={"XFLAG": "1"}).output.strip())
print("env0 :", r.invoke(cmd, [], env={"XFLAG": "0"}).output.strip())
print("none :", r.invoke(cmd, []).output.strip())
print("UNSET is", UNSET)
