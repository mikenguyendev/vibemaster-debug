import sys
sys.path.insert(0, "src")
import click

sub = click.Group("sub")


@sub.command("export")
def export():
    click.echo("exported")


sub.add_command(click.Group("inner"))

cc = click.CommandCollection("cc", sources=[sub], chain=True)
ctx = click.Context(cc)
try:
    print("complete:", [i.value for i in cc.shell_complete(ctx, "e")])
except Exception as e:
    print("complete raised:", type(e).__name__, e)

try:
    cc.main(["export"], standalone_mode=False)
except Exception as e:
    print("invoke export raised:", type(e).__name__, e)

cc2 = click.CommandCollection("cc2", sources=[sub])
try:
    cc2.main(["exprot"], standalone_mode=False)
except click.UsageError as e:
    print("typo message:", e.format_message())
