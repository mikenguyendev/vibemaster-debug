import datetime as dt

import click
from click.testing import CliRunner
from click.types import DateTime, FloatRange, IntRange

# 1. NaN passes a bounded FloatRange
ft = FloatRange(0.0, 1.0)
print("nan ->", repr(ft.convert("nan", None, None)))
print("clamp nan ->", repr(FloatRange(0.0, 1.0, clamp=True).convert("nan", None, None)))

# 2. Unbounded range: repr and help text
print("repr:", repr(IntRange()))


@click.command()
@click.option("--n", type=click.IntRange(), help="n value")
def cmd(n):
    pass


print(CliRunner().invoke(cmd, ["--help"]).output)

# 3. DateTime given a non-str default
try:
    DateTime().convert(dt.date(2020, 1, 1), None, None)
except Exception as e:
    print("DateTime date ->", type(e).__name__, e)
