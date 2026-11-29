import click
from click._utils import UNSET


def cb_a(ctx, param, value):
    if value == "bad":
        raise click.BadParameter("bad value")
    return value


@click.command()
@click.option("--b")
@click.option("--a", callback=cb_a)
def cmd(a, b):
    pass


for args in (["--a", "bad"], ["--a", "good"], []):
    ctx = cmd.make_context("cmd", list(args), resilient_parsing=True)
    b_val = ctx.params.get("b", "<absent>")
    print("args", args, "-> params", ctx.params, "| b is UNSET:", b_val is UNSET, "| b source", ctx.get_parameter_source("b"))

# Same, but non-resilient: does the failing callback leave a visible trace?
try:
    cmd.make_context("cmd", ["--a", "bad"])
except click.BadParameter as e:
    print("strict raised BadParameter:", e.format_message())
