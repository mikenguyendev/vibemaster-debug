import sys

sys.path.insert(0, "src")
import click  # noqa: E402
from click.shell_completion import _resolve_context, _resolve_incomplete  # noqa: E402


@click.command()
@click.option("--level")
@click.argument("name", required=False)
def cli(level, name):
    pass


def run(args, incomplete):
    ctx = _resolve_context(cli, {}, "cli", list(args))
    a = list(args)
    obj, inc = _resolve_incomplete(ctx, a, incomplete)
    kind = type(obj).__name__
    label = getattr(obj, "name", None) or getattr(obj, "opts", None)
    print(f"args={args!r} incomplete={incomplete!r} -> {kind}({label}) "
          f"incomplete={inc!r} args_after={a!r}")


run([], "--lev")
run([], "x")
run(["--"], "--level=")
run(["--"], "--lev")
run(["--"], "--level=abc")
run([], "--level=ab")
