import os
import sys
import time
import unittest
from unittest import mock

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
sys.path.insert(0, os.path.join(ROOT, "src"))

from click import _termui_impl as ti  # noqa: E402


class U005(unittest.TestCase):
    def test_01_caller_exception_lost(self):
        # Pager that exits immediately, like a user pressing q in less.
        with mock.patch.object(ti, "isatty", return_value=True), mock.patch.dict(
            os.environ, {"PAGER": "true"}
        ):
            raised = None
            try:
                with ti.get_pager_file() as f:
                    f.write("some buffered text\n")
                    time.sleep(0.5)  # let the pager exit
                    raise ValueError("caller failure")
            except ValueError as e:
                raised = e
        self.assertIsNotNone(
            raised, "caller's ValueError was swallowed by get_pager_file/_pipepager"
        )

    def test_02_unbalanced_pager_quote(self):
        with mock.patch.object(ti, "isatty", return_value=True), mock.patch.dict(
            os.environ, {"PAGER": 'less "'}
        ):
            try:
                cm = ti._pager_contextmanager()
            except ValueError as e:
                self.fail(f"unbalanced PAGER quote raised ValueError: {e}")
            del cm

    def test_03_option_argument_with_r(self):
        self.assertFalse(
            ti._less_uses_raw_mode("-perror", []),
            "LESS=-perror (search pattern) detected as raw-mode request",
        )
        self.assertFalse(
            ti._less_uses_raw_mode("", ["-orun.log"]),
            "PAGER='less -orun.log' (log file) detected as raw-mode request",
        )


if __name__ == "__main__":
    unittest.main()
