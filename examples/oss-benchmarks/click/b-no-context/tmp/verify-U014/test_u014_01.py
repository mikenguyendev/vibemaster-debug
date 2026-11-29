import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import click
from click.testing import CliRunner


@click.group(context_settings={"token_normalize_func": str.lower})
def cli():
    pass


@cli.command()
def foo():
    pass


def test_unknown_command_names_typed_token():
    result = CliRunner().invoke(cli, ["BAR"])
    assert result.exit_code == 2
    assert "No such command 'BAR'." in result.output, (
        "error names normalized token instead of typed one: " + result.output.strip().splitlines()[-1]
    )


if __name__ == "__main__":
    test_unknown_command_names_typed_token()
