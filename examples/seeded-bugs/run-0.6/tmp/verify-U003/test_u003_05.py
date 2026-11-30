import unittest

import _path  # noqa: F401
from shop.cart import refund_cents


class T(unittest.TestCase):
    def test_refund_never_exceeds_paid(self):
        self.assertLessEqual(refund_cents(1000, returned=3, bought=2), 1000, "refund exceeds amount paid")


if __name__ == "__main__":
    unittest.main()
