import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click  # noqa: E402
from click.globals import get_current_context  # noqa: E402


@click.group()
def cli():
    pass


@cli.command()
def sub():
    def boom():
        raise RuntimeError("teardown failed")

    click.get_current_context().call_on_close(boom)


class T(unittest.TestCase):
    def test_stack_balanced_after_teardown_error(self):
        self.assertIsNone(get_current_context(silent=True))
        with self.assertRaises(RuntimeError):
            cli.main(["sub"], prog_name="cli", standalone_mode=False)
        stale = get_current_context(silent=True)
        self.assertIsNone(
            stale,
            "stale context left on thread-local stack after teardown error: "
            + str(stale and stale.info_name),
        )


if __name__ == "__main__":
    unittest.main()
