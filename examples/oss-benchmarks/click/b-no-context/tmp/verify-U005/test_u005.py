import os
import shlex
import sys
import unittest
from unittest import mock

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))
import click  # noqa: E402
from click import _termui_impl as ti  # noqa: E402


class T(unittest.TestCase):
    def test_01_unbalanced_pager_quote(self):
        with mock.patch.dict(os.environ, {"PAGER": 'less "-R'}), mock.patch.object(
            ti, "isatty", lambda s: True
        ):
            try:
                ti._pager_contextmanager()
            except ValueError as e:
                self.fail(
                    f"U005-01 unbalanced PAGER quote raised instead of falling back: {e}"
                )

    def test_01b_windows_apostrophe_path(self):
        with self.assertRaises(ValueError):
            shlex.split("C:\\Users\\O'Brien\\less.exe")

    def test_02_prompt_arg_read_as_raw(self):
        self.assertFalse(
            ti._less_uses_raw_mode("-Pprogram", []),
            "U005-02 -Pprogram prompt value read as raw-mode request",
        )

    def test_03_generator_brokenpipe_swallowed(self):
        def gen():
            yield "a"
            raise BrokenPipeError("from generator, not pager")

        with mock.patch.dict(
            os.environ, {"PAGER": "cat", "TERM": "xterm"}
        ), mock.patch.object(ti, "isatty", lambda s: True):
            with self.assertRaises(
                BrokenPipeError,
                msg="U005-03 generator BrokenPipeError swallowed by _pipepager",
            ):
                click.echo_via_pager(gen())


if __name__ == "__main__":
    unittest.main()
