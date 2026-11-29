import sys

sys.path.insert(0, "src")
from click._textwrap import TextWrapper
from click._compat import term_len

styled = "\x1b[31m" + "abcdefghijklmnop" + "\x1b[0m"
w = TextWrapper(width=10, initial_indent="", subsequent_indent="", replace_whitespace=False)
for line in w.wrap(styled):
    print(repr(line), "visible=", term_len(line))

print("--- plain word, same width")
for line in TextWrapper(width=10, replace_whitespace=False).wrap("abcdefghijklmnop"):
    print(repr(line), "visible=", term_len(line))

print("--- styled word, cut inside escape")
styled2 = "ab\x1b[31mcdefghijklmnopqrstuvwxyz"
for line in TextWrapper(width=10, replace_whitespace=False).wrap(styled2):
    print(repr(line), "visible=", term_len(line))
