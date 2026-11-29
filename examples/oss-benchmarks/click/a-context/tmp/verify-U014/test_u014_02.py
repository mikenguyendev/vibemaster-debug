import sys
import unittest

sys.path.insert(0, "src")

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


class TestCollectionSuggestions(unittest.TestCase):
    def test_source_command_suggested(self):
        src = click.Group("src")

        @src.command()
        def export():
            pass

        cc = click.CommandCollection(sources=[src])
        r = CliRunner().invoke(cc, ["exprot"])
        self.assertIn(
            "Did you mean 'export'?",
            r.output,
            "CommandCollection gave no suggestion for a source-only command",
        )


if __name__ == "__main__":
    unittest.main()
