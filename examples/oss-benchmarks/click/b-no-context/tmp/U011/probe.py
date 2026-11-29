import warnings

import click
from click.testing import CliRunner


@click.command()
@click.option("--name", default="x")
def sub(name):
    click.echo(name)


# Same command registered under two groups with different help flags
g1 = click.Group("g1")
g1.add_command(sub, "sub")
g2 = click.Group("g2", context_settings={"help_option_names": ["-h"]})
g2.add_command(sub, "sub")

r = CliRunner()
print("g1 sub --help exit:", r.invoke(g1, ["sub", "--help"]).exit_code)
res = r.invoke(g2, ["sub", "-h"])
print("g2 sub -h exit:", res.exit_code, repr(res.output[:80]))


# Argument help formatting
@click.command()
@click.argument("src", help="source file")
@click.argument("dst")
def cp(src, dst):
    pass


print(cp.get_help(click.Context(cp, info_name="cp")))


# name collision warning
@click.command()
@click.argument("verbose")
@click.option("--verbose", is_flag=True)
def w(verbose):
    pass


with warnings.catch_warnings(record=True) as rec:
    warnings.simplefilter("always")
    w.get_params(click.Context(w))
    print("warnings:", [str(x.message)[:60] for x in rec])
