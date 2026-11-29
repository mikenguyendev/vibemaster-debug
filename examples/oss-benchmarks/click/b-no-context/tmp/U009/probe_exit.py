import sys

sys.path.insert(0, "<bench>/run-b/src")

import click  # noqa: E402
from click.globals import get_current_context  # noqa: E402

print("click from", click.__file__)
cmd = click.Command("demo")
ctx = click.Context(cmd, info_name="demo")


def bad_close():
    raise RuntimeError("flush failed")


ctx.call_on_close(bad_close)
try:
    with ctx:
        pass
except RuntimeError as e:
    print("raised:", e)

print("ctx still current after failed exit:", get_current_context(silent=True) is ctx)
print("depth:", ctx._depth)
