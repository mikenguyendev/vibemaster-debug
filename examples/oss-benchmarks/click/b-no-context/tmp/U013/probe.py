import sys
sys.path.insert(0, "src")
import click
from click.testing import CliRunner

r = CliRunner()

# Probe 1: result callback whose first parameter shares a name with a group option
@click.group(invoke_without_command=True)
@click.option("--result", default="x")
def cli1(result):
    pass


@cli1.result_callback()
def cb1(result, **kw):
    return result


res = r.invoke(cli1, ["--result", "abc"])
print("probe1 exit", res.exit_code, repr(res.exception))

# Probe 2: chain group built via constructor with a nested group
@click.command("sub")
def sub():
    click.echo("sub ran")


inner = click.Group("inner", commands=[sub])
outer = click.Group("outer", chain=True, commands=[inner])
print("probe2 constructed without error")
res = r.invoke(outer, ["inner", "sub"])
print("probe2 exit", res.exit_code, repr(res.exception), res.output.strip())

# Same via add_command, for comparison
outer2 = click.Group("outer2", chain=True)
try:
    outer2.add_command(inner)
    print("probe2b add_command accepted")
except RuntimeError as e:
    print("probe2b add_command RuntimeError:", e)
