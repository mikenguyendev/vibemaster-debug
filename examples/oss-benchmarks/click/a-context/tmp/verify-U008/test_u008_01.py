import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
from click.testing import CliRunner


@click.command()
@click.option("--pair", nargs=2, multiple=True, envvar="PAIR")
def cli(pair):
    click.echo(repr(pair))


def test_cli_leftover_rejected():
    r = CliRunner().invoke(cli, ["--pair", "a", "b", "--pair", "c"])
    print("CLI:", r.exit_code, r.output)


def test_envvar_leftover_rejected():
    r = CliRunner().invoke(cli, [], env={"PAIR": "a b c"})
    print("ENV:", r.exit_code, r.output)
    assert r.exit_code == 2, (
        f"envvar leftover value 'c' silently dropped: exit={r.exit_code} output={r.output!r}"
    )


def test_nonmultiple_envvar_rejected():
    @click.command()
    @click.option("--pair", nargs=2, envvar="PAIR")
    def single(pair):
        click.echo(repr(pair))

    r = CliRunner().invoke(single, [], env={"PAIR": "a b c"})
    print("ENV non-multiple:", r.exit_code, r.output)


if __name__ == "__main__":
    test_nonmultiple_envvar_rejected()
    test_cli_leftover_rejected()
    test_envvar_leftover_rejected()
