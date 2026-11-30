import unittest

import _path  # noqa: F401
from shop.cart import Cart, Item


class T(unittest.TestCase):
    def test_page_one_is_first_items(self):
        c = Cart(items=[Item(f"SKU-{i}", 100) for i in range(15)])
        skus = [i.sku for i in c.page(1)]
        self.assertEqual(skus[:1], ["SKU-0"], "page(1) does not start at the first item (1-based page treated as 0-based)")


if __name__ == "__main__":
    unittest.main()
