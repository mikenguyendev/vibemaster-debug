import click
from click.shell_completion import _resolve_incomplete, _resolve_context


@click.command()
@click.option("--name")
@click.argument("target", type=click.Choice(["alpha", "beta"]))
def cli(name, target):
    pass


def run(args, incomplete):
    ctx = _resolve_context(cli, {}, "cli", list(args))
    a = list(args)
    obj, inc = _resolve_incomplete(ctx, a, incomplete)
    return type(obj).__name__, getattr(obj, "name", None), inc, [
        i.value for i in obj.shell_complete(ctx, inc)
    ]


print("plain option value      ", run(["--name"], ""))
print("after -- , option-like  ", run(["--", "--name"], ""))
print("after -- , option=value ", run(["--", "--name=A"], ""))
print("after -- , plain        ", run(["--"], "al"))
print("opt=value (normal)      ", run([], "--name=A"))
