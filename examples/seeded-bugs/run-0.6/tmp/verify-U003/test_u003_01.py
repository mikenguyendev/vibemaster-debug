import unittest

import _path  # noqa: F401
from shop.cart import Cart, Item


class T(unittest.TestCase):
    def test_apply_coupon_twice(self):
        c = Cart(items=[Item("SKU-A", 1000)], coupon_percent=10)
        first = c.apply_coupon()
        second = c.apply_coupon()
        self.assertEqual(first, 900)
        self.assertEqual(second, 900, "apply_coupon discounted twice on second call")


if __name__ == "__main__":
    unittest.main()
