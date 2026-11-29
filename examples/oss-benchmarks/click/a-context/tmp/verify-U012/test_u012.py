import errno
import sys
import warnings

sys.path.insert(0, "src")
import click  # noqa: E402


def test_epipe_propagates_in_non_standalone():
    @click.command()
    def cli():
        raise OSError(errno.EPIPE, "Broken pipe")

    out, err = sys.stdout, sys.stderr
    got = None
    try:
        cli.main([], standalone_mode=False)
    except SystemExit as e:
        got = ("SystemExit", e.code)
    except OSError as e:
        got = ("OSError", e.errno)
    finally:
        replaced = type(sys.stdout).__name__
        sys.stdout, sys.stderr = out, err
    assert got == ("OSError", errno.EPIPE), (
        f"standalone_mode=False swallowed EPIPE into {got}; stdout now {replaced}"
    )


def test_basecommand_subclass_isinstance():
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        Base = click.BaseCommand

    class MyCmd(Base):
        pass

    cmd = click.Command("plain")
    assert not isinstance(cmd, MyCmd), (
        "isinstance(plain Command, MyCmd subclass of BaseCommand) returned True"
    )
