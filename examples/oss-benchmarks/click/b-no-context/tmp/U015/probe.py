import json
import sys
import warnings

sys.path.insert(0, "src")

import click  # noqa: E402
from click.core import Argument, Option  # noqa: E402

o1 = Option(["-t", "--times"])
print("spec -t/--times:", o1.spec, "name:", o1.name)
o2 = Option(["-v", "-verbose"])
print("spec -v/-verbose:", o2.spec, "name:", o2.name)
print("spec bool:", Option(["--shout/--no-shout"]).spec)
print("arg spec:", Argument(["file_name"]).spec)
print("hidden arg spec:", repr(Argument([], expose_value=False).spec))
print("type for UNSET default:", type(Option(["--x"]).type).__name__)

o = Option(["--n"], default=lambda: 1)
try:
    json.dumps(click.Command("c", params=[o]).to_info_dict())
    print("json ok")
except Exception as e:
    print("json fail:", type(e).__name__, e)

with warnings.catch_warnings(record=True):
    warnings.simplefilter("always")
    try:
        Option(["--d"], required=True, deprecated=True)
    except ValueError as e:
        print("required+deprecated:", e)
