import io
import sys

sys.path.insert(
    0,
    "<bench>/run-b/src",
)
import click._termui_impl as impl  # noqa: E402


class TTY(io.StringIO):
    def isatty(self):
        return True


f = TTY()
bar = impl.ProgressBar(range(5), file=f, width=10)
with bar:
    vals = [next(bar) for _ in range(3)]
    print("yielded", vals, "pos after next() calls:", bar.pos, "finished:", bar.finished)
    for _ in bar:
        pass
    print("pos after for-loop:", bar.pos, "finished:", bar.finished)
print("tail:", repr(f.getvalue()[-80:]))
