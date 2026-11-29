import click


def cb_a(ctx, param, value):
    if value == "bad":
        raise click.BadParameter("bad value")
    return value


@click.command()
@click.option("--a", callback=cb_a)
@click.option("--b", default="x")
def cmd(a, b):
    pass


for args in (["--a", "bad"], ["--a", "good"], []):
    ctx = cmd.make_context("cmd", list(args), resilient_parsing=True)
    print("args", args, "-> params", ctx.params, "| b source", ctx.get_parameter_source("b"))
