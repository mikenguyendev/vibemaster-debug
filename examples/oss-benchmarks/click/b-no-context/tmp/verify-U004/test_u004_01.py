import io
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "src"))

import click
import click._termui_impl as impl


def test_next_advances_pos():
    impl.isatty = lambda _: True
    out = io.StringIO()
    seen = []
    with click.progressbar(range(10), file=out) as bar:
        while True:
            try:
                seen.append(next(bar))
            except StopIteration:
                break
        pos_in_loop = bar.pos
        finished = bar.finished
    assert seen == list(range(10))
    assert pos_in_loop == 10, (
        f"next(bar) consumed {len(seen)} items but bar.pos stayed at {pos_in_loop}"
        f" (finished={finished})"
    )


if __name__ == "__main__":
    test_next_advances_pos()
    print("passed")
