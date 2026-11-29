import errno
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import click  # noqa: E402
from click.core import _BaseCommand  # noqa: E402


@click.command()
def plain():
    pass


class MyCmd(_BaseCommand):
    pass


print("isinstance(plain Command, MyCmd subclass of _BaseCommand) ->", isinstance(plain, MyCmd))


@click.command()
def boom():
    raise OSError(errno.EPIPE, "Broken pipe")


try:
    boom.main(args=[], standalone_mode=False, prog_name="boom")
    print("no exception")
except SystemExit as e:
    print("non-standalone EPIPE -> SystemExit", e.code, "; stdout wrapped:", type(sys.stdout).__name__)
except OSError as e:
    print("non-standalone EPIPE -> OSError propagated", e)
