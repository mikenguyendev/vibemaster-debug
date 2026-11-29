import os
import sys
import time
from pathlib import Path

sys.path.insert(0, "src")
from click import _termui_impl as m  # noqa: E402

# Probe 1: body raises after the pager process has exited, with data still buffered.
m._pager_contextmanager = lambda color=None: m._pipepager(Path("/usr/bin/true"), [], color)
try:
    with m.get_pager_file(color=False) as p:
        p.write("x" * 10)
        time.sleep(0.3)
        raise ValueError("real error")
except ValueError as e:
    print("P1 original error surfaced:", repr(e))
except BaseException as e:
    print("P1 different exception:", repr(e))
else:
    print("P1 no exception: original ValueError was lost")

# Probe 2: PAGER with unbalanced quote, through the real resolver (no patch).
m = __import__("importlib").reload(m)
os.environ["PAGER"] = 'less "'
os.environ["TERM"] = "xterm"
try:
    # Force the tty branch so PAGER is actually parsed.
    import click._termui_impl as ti
    orig_isatty = ti.isatty
    ti.isatty = lambda s: True
    try:
        with ti.get_pager_file(color=False) as p:
            pass
        print("P2 no exception")
    finally:
        ti.isatty = orig_isatty
except Exception as e:
    print("P2 exception:", type(e).__name__, e)

# Probe 3: short option with attached argument containing 'r'.
print("P3 raw-mode for LESS=-perror:", m._less_uses_raw_mode("-perror", []))
