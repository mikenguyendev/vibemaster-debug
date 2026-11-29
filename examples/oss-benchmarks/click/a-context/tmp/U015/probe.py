import warnings

warnings.simplefilter("always")
import click  # noqa: E402

ctx = click.Context(click.Command("x"))

o = click.Option(["-t", "--times"])
print("spec", repr(o.spec), "name", repr(o.name))

print("arg spec", repr(click.Argument(["filename"]).spec))

f = click.Option(["--flag/--no-flag"])
print("flag", repr(f.spec), f.opts, f.secondary_opts, repr(f.name))

print("metavar nargs2", repr(click.Option(["--n"], type=int, nargs=2).make_metavar(ctx)))
print("metavar explicit nargs2", repr(click.Option(["--v"], metavar="X", nargs=2).make_metavar(ctx)))

print("argdash", repr(click.Argument(["x-y"]).name), repr(click.Argument(["x-y"]).spec))

p = click.Option(["--x"])
print("default raw", repr(p.default), "info", p.to_info_dict()["default"])

a = click.Argument(["f"], default=None)
print("arg default None required", a.required)

b = click.Argument(["g"], nargs=-1)
print("nargs -1 required", b.required)

c = click.Option(["--cnt"], count=True)
print("count default", repr(c.default), c.get_default(ctx))
