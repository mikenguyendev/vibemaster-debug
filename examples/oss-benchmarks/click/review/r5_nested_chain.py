"""U013-01: Group(chain=True, commands=...) accepts a nested group that add_command rejects."""
import click

sub = click.Group("sub", chain=True, commands={"x": click.Command("x", callback=lambda: None)})
try:
    click.Group("top", chain=True).add_command(sub)
    print("add_command: accepted")
except RuntimeError as e:
    print("add_command: RuntimeError:", str(e)[:80])
try:
    click.Group("top", chain=True, commands={"sub": sub})
    bug = True
    print("constructor: accepted")
except RuntimeError as e:
    bug = False
    print("constructor: RuntimeError:", str(e)[:80])
print("DEFECT PRESENT" if bug else "not reproduced")
raise SystemExit(1 if bug else 0)
