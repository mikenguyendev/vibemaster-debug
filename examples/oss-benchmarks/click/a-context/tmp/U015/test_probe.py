import click


def test_probe(capsys):
    ctx = click.Context(click.Command("x"))
    out = []
    o = click.Option(["-t", "--times"])
    out.append(("spec", o.spec, "name", o.name))
    out.append(("arg spec", click.Argument(["filename"]).spec))
    f = click.Option(["--flag/--no-flag"])
    out.append(("flag", f.spec, f.opts, f.secondary_opts, f.name))
    out.append(("metavar nargs2", click.Option(["--n"], type=int, nargs=2).make_metavar(ctx)))
    out.append(("metavar explicit", click.Option(["--v"], metavar="X", nargs=2).make_metavar(ctx)))
    out.append(("argdash", click.Argument(["x-y"]).name, click.Argument(["x-y"]).spec))
    p = click.Option(["--x"])
    out.append(("default raw", repr(p.default), p.to_info_dict()["default"]))
    out.append(("count", repr(click.Option(["--cnt"], count=True).default)))
    b = click.Argument(["g"], nargs=-1)
    out.append(("nargs -1 required", b.required))
    for line in out:
        print(line)
    assert False, out
