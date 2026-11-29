import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


def test_multiple_nargs2_envvar_odd_tokens_rejected():
    seen = []

    @click.command()
    @click.option("--pair", nargs=2, multiple=True, envvar="PAIR")
    def cli(pair):
        seen.append(pair)

    r = CliRunner().invoke(cli, [], env={"PAIR": "a b c"})
    assert r.exit_code != 0, f"envvar token 'c' silently dropped: callback got {seen!r}"


def test_single_nargs2_envvar_odd_tokens_rejected():
    @click.command()
    @click.option("--pair", nargs=2, envvar="PAIR2")
    def cli(pair):
        pass

    r = CliRunner().invoke(cli, [], env={"PAIR2": "a b c"})
    assert r.exit_code != 0 and "Takes 2 values but 3 were given" in r.output


def test_cli_odd_tokens_rejected():
    @click.command()
    @click.option("--pair", nargs=2, multiple=True)
    def cli(pair):
        pass

    r = CliRunner().invoke(cli, ["--pair", "a", "b", "--pair", "c"])
    assert r.exit_code != 0


if __name__ == "__main__":
    import pytest

    sys.exit(pytest.main(["-q", __file__]))
