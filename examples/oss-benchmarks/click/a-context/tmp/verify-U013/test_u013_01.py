import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", "src"))

import click
from click.testing import CliRunner

sub = click.Group("sub", chain=True)


@sub.command()
def x():
    click.echo("x ran")


@click.command()
def y():
    click.echo("y ran")


def test_constructor_rejects_nested_chain_group():
    other = click.Group("other", chain=True)
    try:
        other.add_command(sub)
        add_raised = False
    except RuntimeError:
        add_raised = True
    assert add_raised

    try:
        top = click.Group("top", chain=True, commands={"sub": sub, "y": y})
        ctor_raised = False
    except RuntimeError:
        ctor_raised = True
    if not ctor_raised:
        r = CliRunner().invoke(top, ["sub", "x", "y"])
        print("exit", r.exit_code, repr(r.output))
    assert ctor_raised, "Group(chain=True, commands=...) accepted a nested group that add_command rejects"


if __name__ == "__main__":
    test_constructor_rejects_nested_chain_group()
