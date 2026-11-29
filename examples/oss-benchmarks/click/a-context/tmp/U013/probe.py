import click
from click.testing import CliRunner

r = CliRunner()

# A: error message for a command name that normalization changes
ctx_settings = dict(token_normalize_func=lambda x: x.lower())


@click.group(context_settings=ctx_settings)
def cli():
    pass


@cli.command()
def foo():
    pass


res = r.invoke(cli, ["FOOBAR"])
print("A exit", res.exit_code, "|", res.output.strip().splitlines()[-1])

# B: nested chain group passed to the constructor (bypasses _check_nested_chain)
sub = click.Group("sub", commands=[click.Command("x", callback=lambda: print("x ran"))])
top2 = click.Group("top2", chain=True, commands=dict(sub=sub))


@top2.command()
def y():
    print("y ran")


res = r.invoke(top2, ["sub", "x", "y"])
print("B exit", res.exit_code, res.output.strip(), repr(res.exception))

# B2: same group via add_command -> should raise
top3 = click.Group("top3", chain=True)
try:
    top3.add_command(sub)
    print("B2 no error")
except RuntimeError as e:
    print("B2 RuntimeError:", e)
