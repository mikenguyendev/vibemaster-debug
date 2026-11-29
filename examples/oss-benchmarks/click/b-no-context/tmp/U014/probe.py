import sys
import os

ROOT = "<bench>/run-b"
sys.path.insert(0, os.path.join(ROOT, "src"))

import click
from click.testing import CliRunner


def probe_normalize():
    @click.group(token_normalize_func=str.lower)
    def cli():
        pass

    @cli.command()
    def foo():
        click.echo("foo ran")

    r = CliRunner().invoke(cli, ["BAR"])
    print("normalize: exit", r.exit_code)
    print("normalize: output", repr(r.output))


def probe_chain_order():
    @click.group(chain=True)
    def cli():
        click.echo("group cb")

    @cli.command()
    def a():
        click.echo("a ran")

    @cli.command()
    @click.option("--n", type=int)
    def b(n):
        click.echo("b ran")

    r = CliRunner().invoke(cli, ["a", "b", "--n", "x"])
    print("chain bad option: exit", r.exit_code)
    print("chain bad option: output", repr(r.output))

    r = CliRunner().invoke(cli, ["a", "b", "--n", "3"])
    print("chain ok: exit", r.exit_code, repr(r.output))


def probe_chain_missing_middle():
    @click.group(chain=True)
    def cli():
        pass

    @cli.command()
    def a():
        click.echo("a ran")

    @cli.command()
    @click.argument("x")
    def b(x):
        click.echo("b ran %s" % x)

    r = CliRunner().invoke(cli, ["a", "b"])
    print("chain missing arg: exit", r.exit_code, repr(r.output))


def probe_collection():
    @click.group()
    def g1():
        pass

    @g1.command()
    def one():
        click.echo("one")

    @click.group()
    def g2():
        pass

    @g2.command()
    def one():
        click.echo("g2 one")

    @g2.command()
    def two():
        click.echo("two")

    cc = click.CommandCollection(sources=[g1, g2])
    print("collection list:", cc.list_commands(click.Context(cc)))
    r = CliRunner().invoke(cc, ["one"])
    print("collection one: exit", r.exit_code, repr(r.output))
    r = CliRunner().invoke(cc, ["two"])
    print("collection two: exit", r.exit_code, repr(r.output))


for f in (probe_normalize, probe_chain_order, probe_chain_missing_middle, probe_collection):
    print("==", f.__name__)
    try:
        f()
    except Exception as e:  # noqa: probe script
        print("EXC", type(e).__name__, e)
