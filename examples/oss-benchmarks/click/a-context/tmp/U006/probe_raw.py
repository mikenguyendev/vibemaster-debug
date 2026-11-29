import os
import sys
import io

sys.path.insert(0, "src")
import click._termui_impl as impl


class FakeStdin(io.TextIOBase):
    """stdin that claims to be a tty but whose fd is a plain pipe."""

    def __init__(self, fd):
        self._fd = fd

    def isatty(self):
        return True

    def fileno(self):
        return self._fd


r, w = os.pipe()
sys.stdin = FakeStdin(r)
try:
    with impl.raw_terminal() as fd:
        print("entered", fd)
except Exception as e:
    print("raised:", type(e).__name__, e)
