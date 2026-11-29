"""U005-02: an unbalanced quote in PAGER raises an uncaught ValueError on a terminal."""
import os, sys
from unittest import mock
import click

os.environ["PAGER"] = 'less "'
os.environ.pop("LESS", None)
with mock.patch.object(sys.stdin, "isatty", return_value=True), \
        mock.patch.object(sys.stdout, "isatty", return_value=True):
    try:
        click.echo_via_pager("hello\n")
        bug = False
        print("no error")
    except ValueError as e:
        bug = True
        print("ValueError:", e)
print("DEFECT PRESENT" if bug else "not reproduced")
raise SystemExit(1 if bug else 0)
