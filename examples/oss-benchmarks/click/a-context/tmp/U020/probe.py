import sys
sys.path.insert(0, "<bench>/run-a/src")
import click
from click.testing import CliRunner


def run(multiple):
    @click.command()
    @click.option("--name", multiple=multiple, prompt=True, prompt_required=False)
    def cli(name):
        click.echo(f"got={name!r}")

    r = CliRunner().invoke(cli, ["--name"], input="typed\n")
    print("multiple=%s exit=%s out=%r exc=%r" % (multiple, r.exit_code, r.output, r.exception))


run(False)
run(True)

for kw in [dict(), dict(nargs=-1), dict(default=None)]:
    a = click.Argument(["f"], **kw)
    print(kw, "required=", a.required)
