import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
from click.testing import CliRunner


class T(unittest.TestCase):
    def test_shared_command_honours_second_group_help_names(self):
        @click.command()
        def sub():
            click.echo("ran")

        @click.group()
        def a():
            pass

        @click.group(context_settings={"help_option_names": ["-h"]})
        def b():
            pass

        a.add_command(sub)
        b.add_command(sub)
        r = CliRunner()
        ra = r.invoke(a, ["sub", "--help"])
        self.assertEqual(ra.exit_code, 0, ra.output)
        rb = r.invoke(b, ["sub", "-h"])
        self.assertEqual(
            rb.exit_code,
            0,
            "shared command ignored group B help_option_names (cached --help from group A)",
        )


if __name__ == "__main__":
    unittest.main()
