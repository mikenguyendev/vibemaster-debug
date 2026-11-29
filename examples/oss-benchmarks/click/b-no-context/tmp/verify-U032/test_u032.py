import sys
import unittest
from unittest import mock

sys.path.insert(0, "src")
import click  # noqa: E402
from click import termui  # noqa: E402


class T(unittest.TestCase):
    def test_bold_survives_dim_false(self):
        out = click.style("Warning", bold=True, dim=False, reset=False)
        codes = out[: out.index("Warning")]
        self.assertFalse(
            codes.endswith("\033[22m"),
            "bold=True was cancelled by SGR 22 from dim=False: %r" % codes,
        )

    def test_pause_err_checks_stderr(self):
        shown = []

        def fake_isatty(s):
            return s is not sys.stdout  # stdout redirected to a file

        with mock.patch.object(termui, "isatty", fake_isatty), mock.patch.object(
            termui, "getchar", lambda *a: shown.append("key")
        ), mock.patch.object(termui, "echo", lambda *a, **k: shown.append("echo")):
            termui.pause(err=True)
        self.assertTrue(
            shown, "pause(err=True) skipped although stdin and stderr are ttys"
        )


unittest.main()
