import os
import subprocess
import sys

ROOT = "<bench>/run-b"
sys.path.insert(0, os.path.join(ROOT, "src"))

import click  # noqa: E402
from click.testing import CliRunner  # noqa: E402


@click.command()
def ok():
    click.echo("hi")


@click.command()
def ctrl_c():
    raise KeyboardInterrupt


@click.command()
def eof():
    raise EOFError


@click.command()
@click.option("--n", type=int, required=True)
def needs(n):
    pass


@click.command()
def exit7():
    ctx = click.get_current_context()
    ctx.exit(7)


@click.command(no_args_is_help=True)
def helpy():
    pass


@click.command()
@click.option("--a")
def opt(a):
    click.echo(repr(a))


def run_standalone(cmd, args):
    code = (
        "import sys; sys.path.insert(0, %r)\n"
        "import click\n"
        "from probe_cmd import cmd\n"
        "cmd.main(args=%r, prog_name='p')\n" % (os.path.join(ROOT, "src"), args)
    )
    return code


# Probe each path in a child process so that sys.exit is observed.
os.makedirs(os.path.join(ROOT, ".vmd/tmp/U012"), exist_ok=True)
cases = {
    "ok": (ok, []),
    "ctrl_c": (ctrl_c, []),
    "eof": (eof, []),
    "needs_missing": (needs, []),
    "exit7": (exit7, []),
    "no_args_help": (helpy, []),
    "opt_default": (opt, []),
}
for name, (cmd, args) in cases.items():
    src = os.path.join(ROOT, ".vmd/tmp/U012", f"probe_cmd_{name}.py")
    with open(src, "w") as fh:
        fh.write(
            "import sys\n"
            f"sys.path.insert(0, {os.path.join(ROOT, 'src')!r})\n"
            "import click\n"
            "@click.command()\n"
            + {
                "ok": "def cmd():\n    click.echo('hi')\n",
                "ctrl_c": "def cmd():\n    raise KeyboardInterrupt\n",
                "eof": "def cmd():\n    raise EOFError\n",
                "needs_missing": "@click.option('--n', type=int, required=True)\ndef cmd(n):\n    pass\n",
                "exit7": "def cmd():\n    click.get_current_context().exit(7)\n",
                "no_args_help": "def cmd():\n    pass\n",
                "opt_default": "@click.option('--a')\ndef cmd(a):\n    click.echo(repr(a))\n",
            }[name]
            + "if __name__ == '__main__':\n    cmd.main(args=sys.argv[1:], prog_name='p')\n"
        )
    # no_args_is_help must be set for that case
    if name == "no_args_help":
        with open(src, "w") as fh:
            fh.write(
                "import sys\n"
                f"sys.path.insert(0, {os.path.join(ROOT, 'src')!r})\n"
                "import click\n"
                "@click.command(no_args_is_help=True)\ndef cmd():\n    pass\n"
                "if __name__ == '__main__':\n    cmd.main(args=sys.argv[1:], prog_name='p')\n"
            )
    proc = subprocess.run(
        [sys.executable, "-I", src, *args],
        capture_output=True,
        text=True,
        timeout=60,
    )
    print(f"== {name}: exit={proc.returncode}")
    print("stdout:", proc.stdout.strip()[:200])
    print("stderr:", proc.stderr.strip()[-300:])

# Non-standalone checks run in-process.
r = ok.main(args=[], standalone_mode=False)
print("non-standalone ok ->", r)
try:
    ctrl_c.main(args=[], standalone_mode=False)
except BaseException as e:  # noqa: BLE001
    print("non-standalone ctrl_c ->", type(e).__name__, "cause:", type(e.__cause__).__name__)
print("non-standalone exit7 ->", exit7.main(args=[], standalone_mode=False))
