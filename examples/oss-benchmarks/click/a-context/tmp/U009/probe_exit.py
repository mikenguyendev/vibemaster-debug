import sys
sys.path.insert(0, "src")
import click
from click.core import Context
from click.globals import get_current_context, _local

cmd = click.Command("demo")
outer = Context(cmd, info_name="outer")
inner = Context(cmd, info_name="inner", parent=outer)


def boom():
    raise RuntimeError("close callback failed")


inner.call_on_close(boom)
try:
    with outer:
        with inner:
            pass
except RuntimeError as e:
    print("raised:", e)
print("stack after failed inner exit:", [c.info_name for c in _local.stack])
print("current context:", get_current_context(silent=True).info_name)
print("outer depth:", outer._depth, "inner depth:", inner._depth)
