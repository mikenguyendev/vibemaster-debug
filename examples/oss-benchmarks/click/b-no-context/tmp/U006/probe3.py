import sys, signal, textwrap, random
sys.path.insert(0, "src")
signal.alarm(60)
from click._textwrap import TextWrapper

random.seed(1)
words = ["a", "bb", "ccc", "--option-name", "dddd", "e" * 30, "x-y-z", "  ", "f" * 3]
cfg = dict(break_long_words=False, break_on_hyphens=False, replace_whitespace=False)
mismatch = 0
n = 0
for i in range(3000):
    text = " ".join(random.choice(words) for _ in range(random.randint(0, 12)))
    w = random.randint(1, 30)
    ind = random.choice(["", " ", "    "])
    kw = dict(width=w, initial_indent=ind, subsequent_indent=ind)
    std = textwrap.TextWrapper(**cfg, **kw).fill(text)
    ours = TextWrapper(**cfg, **kw).fill(text)
    n += 1
    if std != ours:
        mismatch += 1
        if mismatch <= 3:
            print("MISMATCH", repr(text), w, repr(ind), repr(std), repr(ours))
print("cases", n, "mismatches", mismatch)
