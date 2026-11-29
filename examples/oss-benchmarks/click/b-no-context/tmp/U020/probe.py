import warnings

import click

warnings.simplefilter("always")

# P1: argument with no decls, expose_value=False
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    click.Argument([], expose_value=False)
    print("P1 warnings:", [str(x.message) for x in w])

# P2: required DateTime argument metavar
@click.command()
@click.argument("when", type=click.DateTime(formats=["%Y-%m-%d"]))
def c2(when):
    pass

print("P2 usage:", c2.get_usage(click.Context(c2, info_name="c")))

# P3: optional Choice argument metavar
@click.command()
@click.argument("mode", type=click.Choice(["a", "b"]), required=False)
def c3(mode):
    pass

print("P3 usage:", c3.get_usage(click.Context(c3, info_name="c")))

# P4: deprecated optional argument with bracketed metavar
p = click.Argument(["x"], required=False, deprecated=True, type=click.Choice(["a", "b"]))
print("P4 metavar:", p.make_metavar(click.Context(click.Command("c"))))
