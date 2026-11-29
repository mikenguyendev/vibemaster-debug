import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "src"))

import click
from click.globals import get_current_context


def _boom():
    raise RuntimeError("close failed")


def test_stack_after_failing_close_callback():
    ctx = click.Context(click.Command("c"))
    ctx.call_on_close(_boom)
    try:
        with ctx:
            pass
    except RuntimeError:
        pass
    leaked = get_current_context(silent=True)
    assert leaked is None, "context left on thread-local stack after close callback raised"


def test_main_standalone_false_leaks_context():
    @click.command()
    def cli():
        click.get_current_context().call_on_close(_boom)

    try:
        cli.main([], standalone_mode=False)
    except RuntimeError:
        pass
    leaked = get_current_context(silent=True)
    assert leaked is None, "main(standalone_mode=False) left failed context as current context"


if __name__ == "__main__":
    import pytest

    raise SystemExit(pytest.main(["-q", __file__]))
