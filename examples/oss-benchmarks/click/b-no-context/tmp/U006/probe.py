import sys, textwrap, inspect, os, random
sys.path.insert(0, "src")
from click._textwrap import TextWrapper
from click import formatting
import click._termui_impl as ti

src_std = inspect.getsource(textwrap.TextWrapper._wrap_chunks)
src_ours = inspect.getsource(TextWrapper._wrap_chunks)
print("stdlib lines", len(src_std.splitlines()), "ours", len(src_ours.splitlines()))

random.seed(1)
words = ["a", "bb", "ccc", "--option-name", "dddd", "e" * 30, "x-y-z", "  ", ""]
mismatch = 0
for i in range(3000):
    text = " ".join(random.choice(words) for _ in range(random.randint(0, 12)))
    w = random.randint(1, 30)
    ind = random.choice(["", " ", "    ", "      " * 3])
    kw = dict(width=w, initial_indent=ind, subsequent_indent=ind[::-1])
    std = textwrap.TextWrapper(break_long_words=False, break_on_hyphens=False, replace_whitespace=False, **kw).fill(text)
    ours = TextWrapper(break_long_words=False, break_on_hyphens=False, replace_whitespace=False, **kw).fill(text)
    if std != ours:
        mismatch += 1
        if mismatch <= 3:
            print("MISMATCH", repr(text), w, repr(ind), repr(std), repr(ours))
print("parity mismatches (break_long_words=False):", mismatch)

styled = "\x1b[1m--verbose\x1b[0m flag " * 6
print(repr(formatting.wrap_text(styled, 20)))
print(repr(TextWrapper(5, initial_indent=" " * 8, subsequent_indent=" " * 8).fill(" rain")))

os.environ["VISUAL"] = 'vim "'
try:
    ti.Editor().edit_files(["/nonexistent"])
except Exception as e:
    print("edit_files raised", type(e).__module__, type(e).__name__, e)
