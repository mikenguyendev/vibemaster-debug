import io, sys
sys.path.insert(0, "src")
from click._termui_impl import ProgressBar


class TTY(io.StringIO):
    def isatty(self):
        return True


f = TTY()
bar = ProgressBar(range(3), length=3, file=f, width=3)
bar.entered = True
print("first next:", next(bar), "pos=", bar.pos)
print("second next:", next(bar), "pos=", bar.pos)
print("third next:", next(bar), "pos=", bar.pos)

f2 = TTY()
bar2 = ProgressBar(range(3), length=3, file=f2, width=3)
with bar2:
    for x in bar2:
        pass
print("for-loop: pos=", bar2.pos, "finished=", bar2.finished)
