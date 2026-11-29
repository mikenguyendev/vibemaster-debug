import io
import sys
import time
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "src"))

import click._termui_impl as impl  # noqa: E402
from click._termui_impl import ProgressBar  # noqa: E402


class T(unittest.TestCase):
    def setUp(self):
        self._orig = impl.isatty
        impl.isatty = lambda _: True

    def tearDown(self):
        impl.isatty = self._orig

    def test_u004_01_next_advances_pos(self):
        bar = ProgressBar(None, length=3, file=io.StringIO())
        seen = []
        with bar:
            next(bar)
            next(bar)
            seen.append(bar.pos)
        self.assertEqual(seen[0], 1, "next(bar) did not advance pos (U004-01)")

    def test_u004_02_update_zero_indeterminate(self):
        def gen():
            yield 1

        bar = ProgressBar(gen(), file=io.StringIO(), update_min_steps=0)
        with bar:
            bar.start -= 2
            bar.last_eta -= 2
            try:
                bar.update(0)
            except IndexError as e:
                self.fail(f"update(0) on indeterminate bar raised IndexError (U004-02): {e}")


if __name__ == "__main__":
    unittest.main()
