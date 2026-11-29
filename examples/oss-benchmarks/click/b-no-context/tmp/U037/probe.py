import sys
sys.path.insert(0, "src")
import datetime
from click.types import FloatRange, IntRange, Choice, DateTime


def show(label, fn):
    try:
        print(label, "->", repr(fn()))
    except Exception as e:
        print(label, "-> EXC", type(e).__name__, e)


show("FloatRange(0,1) nan", lambda: FloatRange(0.0, 1.0).convert("nan", None, None))
show("FloatRange(0,1) 2", lambda: FloatRange(0.0, 1.0).convert("2", None, None))
show("FloatRange(0,1,clamp) nan", lambda: FloatRange(0.0, 1.0, clamp=True).convert("nan", None, None))
show("IntRange() repr", lambda: repr(IntRange()))
show("IntRange(0,5,min_open) 0", lambda: IntRange(0, 5, min_open=True).convert("0", None, None))
show("IntRange(0,5,min_open,clamp) 0", lambda: IntRange(0, 5, min_open=True, clamp=True).convert("0", None, None))
show("IntRange(0,5,max_open,clamp) 9", lambda: IntRange(0, 5, max_open=True, clamp=True).convert("9", None, None))
show("DateTime date default", lambda: DateTime().convert(datetime.date(2020, 1, 1), None, None))
show("Choice ci shell_complete R", lambda: Choice(["Red", "Green"], case_sensitive=False).shell_complete(None, None, "R"))
show("Choice ci invalid msg", lambda: Choice(["Red", "Green"], case_sensitive=False).get_invalid_choice_message("x", None))
