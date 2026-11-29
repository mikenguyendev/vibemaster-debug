import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "src"))

import click
from click.testing import CliRunner


def test_u011_01_help_option_follows_context():
    @click.command()
    def sub():
        click.echo("ran")

    root = click.Group(context_settings={"help_option_names": ["-h"]}, commands={"sub": sub})
    runner = CliRunner()
    assert runner.invoke(sub, ["--help"]).exit_code == 0
    r = runner.invoke(root, ["sub", "-h"])
    assert r.exit_code == 0, "U011-01: cached help option kept '--help' and ignored ctx help_option_names ['-h']"


def test_u011_02_short_help_stops_at_form_feed():
    @click.command(help="Deletes the cache.\f\nwipe internal state, not for users")
    def purge():
        pass

    cli = click.Group(commands={"purge": purge})
    out = CliRunner().invoke(cli, ["--help"]).output
    assert "wipe internal state" not in out, "U011-02: group listing shows short help text after the form feed"


if __name__ == "__main__":
    import pytest

    raise SystemExit(pytest.main(["-q", __file__]))
