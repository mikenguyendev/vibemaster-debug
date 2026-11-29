import sys
sys.path.insert(0, "<bench>/run-a/src")
import click
from click.testing import CliRunner
print("click from:", click.__file__)

r = CliRunner()

# 1. required option with explicit default=None, not supplied
@click.command()
@click.option("--name", required=True, default=None)
def a(name):
    click.echo(f"name={name!r}")
res = r.invoke(a, [])
print("1 required+default None:", res.exit_code, res.output.strip(), res.exception)

# 2. required option with no default at all
@click.command()
@click.option("--name", required=True)
def b(name):
    click.echo(f"name={name!r}")
res = r.invoke(b, [])
print("2 required no default:", res.exit_code, res.output.strip())

# 3. required option with default_map None
@click.command(context_settings={"default_map": {"name": None}})
@click.option("--name", required=True)
def c(name):
    click.echo(f"name={name!r}")
res = r.invoke(c, [])
print("3 required + default_map None:", res.exit_code, res.output.strip(), res.exception)

# 4. callback sets another param to None
def cb_second(ctx, param, value):
    ctx.params["other"] = None
    return value
@click.command()
@click.option("--other")
@click.option("--trigger", callback=cb_second)
def d(other, trigger):
    click.echo(f"other={other!r} trigger={trigger!r}")
res = r.invoke(d, [])
print("4 callback set None:", res.exit_code, res.output.strip(), res.exception)

# 5. callback raises in resilient mode -> other params left as None?
def boom(ctx, param, value):
    raise click.BadParameter("boom")
@click.command()
@click.option("--other")
@click.option("--trig", callback=boom)
def e(other, trig):
    pass
ctx = e.make_context("e", ["--trig", "x"], resilient_parsing=True)
print("5 resilient ctx.params after callback failure:", ctx.params)
