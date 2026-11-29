import os
import pty
import signal
import tty
import sys
import termios
import unittest
from unittest import mock

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))
from click import _termui_impl as ti  # noqa: E402


class FakeStdin:
    def __init__(self, fd):
        self._fd = fd
        self.encoding = "utf-8"

    def isatty(self):
        return True

    def fileno(self):
        return self._fd


class T(unittest.TestCase):
    def test_01_termios_error_hidden(self):
        r, w = os.pipe()  # not a terminal
        try:
            with mock.patch.object(sys, "stdin", FakeStdin(r)):
                try:
                    ti.getchar(False)
                except termios.error:
                    return
                except RuntimeError as e:
                    self.fail(f"termios.error was hidden behind RuntimeError: {e}")
        finally:
            os.close(r)
            os.close(w)

    def test_02_split_utf8(self):
        master, slave = pty.openpty()
        try:
            import faulthandler
            import threading
            import time

            faulthandler.dump_traceback_later(10, exit=True)
            # 33 bytes pasted at once: 31 x 'a' + 2-byte e-acute at bytes 31-32.
            data = ("a" * 31 + "é").encode()

            def paste():
                time.sleep(0.5)  # after getchar has put the pty in raw mode
                os.write(master, data)

            th = threading.Thread(target=paste)
            th.start()
            with mock.patch.object(sys, "stdin", FakeStdin(slave)):
                first = ti.getchar(False)
            th.join()
            self.assertNotIn(
                "�",
                first,
                "UTF-8 char split at the 32-byte os.read boundary became U+FFFD",
            )
        finally:
            faulthandler.cancel_dump_traceback_later()
            os.close(master)
            os.close(slave)


if __name__ == "__main__":
    unittest.main()
