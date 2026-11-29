import os, sys, unittest
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))
import click
from click.testing import CliRunner


class T(unittest.TestCase):
    def test_01_nonbool_flag_envvar(self):
        @click.command()
        @click.option("--x", is_flag=True, type=str, envvar="XFLAG")
        def cli(x):
            click.echo(repr(x))

        r = CliRunner()
        cmd = r.invoke(cli, ["--x"]).output.strip()
        env = r.invoke(cli, [], env={"XFLAG": "1"}).output.strip()
        print("cmdline:", cmd, "env:", env, file=sys.stderr)
        self.assertEqual(
            env, cmd,
            "U019-01: truthy envvar on non-bool flag without flag_value did not activate the flag",
        )

    def test_02_multiple_nargs_envvar(self):
        @click.command()
        @click.option("--pairs", multiple=True, nargs=2, envvar="PAIRS")
        def cli(pairs):
            click.echo(repr(pairs))

        r = CliRunner()
        res = r.invoke(cli, [], env={"PAIRS": "a b c"})
        print("env out:", res.exit_code, res.output, file=sys.stderr)
        cl = r.invoke(cli, ["--pairs", "a", "b", "--pairs", "c"])
        print("cmd out:", cl.exit_code, cl.output, file=sys.stderr)
        self.assertNotEqual(
            res.exit_code, 0,
            "U019-02: envvar PAIRS='a b c' silently dropped trailing value: " + res.output.strip(),
        )


if __name__ == "__main__":
    unittest.main()
