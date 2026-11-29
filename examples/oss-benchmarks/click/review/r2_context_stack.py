"""U009-01: Context.__exit__ skips pop_context() when a teardown callback raises."""
import click

@click.group()
def cli():
    pass

@cli.command()
@click.pass_context
def sub(ctx):
    def boom():
        raise RuntimeError("teardown failed")
    ctx.call_on_close(boom)

try:
    cli.main(["sub"], standalone_mode=False)
except RuntimeError as e:
    print("raised as expected:", e)
left = click.get_current_context(silent=True)
print("current context after main() returned:", left and left.info_name)
bug = left is not None
print("DEFECT PRESENT" if bug else "not reproduced: stack is empty")
raise SystemExit(1 if bug else 0)
