import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import unittest

import click
from click._termui_impl import Editor


class T(unittest.TestCase):
    def test_unbalanced_quote_editor(self):
        try:
            Editor(editor='vim "').edit("hello")
        except click.ClickException:
            return
        except ValueError as e:
            self.fail(
                "malformed editor command escaped as raw ValueError,"
                f" not ClickException: {e}"
            )
        self.fail("no exception raised")


if __name__ == "__main__":
    unittest.main()
