import sys, os, signal
sys.path.insert(0, "src")
signal.alarm(20)
from click._textwrap import TextWrapper
from click import formatting
import click._termui_impl as ti

which = sys.argv[1]

if which == "ansi":
    styled = "\x1b[1m--verbose\x1b[0m flag " * 6
    print(repr(formatting.wrap_text(styled, 20)))
elif which == "editor":
    os.environ["VISUAL"] = 'vim "'
    try:
        ti.Editor().edit_files(["/nonexistent"])
    except Exception as e:
        print("edit_files raised", type(e).__module__, type(e).__name__, e)
elif which == "indent":
    print(repr(TextWrapper(5, initial_indent=" " * 8, subsequent_indent=" " * 8).fill(" rain")))
