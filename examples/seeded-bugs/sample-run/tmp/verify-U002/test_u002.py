import os
import sys
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))

from api import orders  # noqa: E402
from shop.cart import Cart, Item  # noqa: E402


class T(unittest.TestCase):
    def test_u002_01_ca_total(self):
        cart = Cart(items=[Item("SKU-A", 1000)])
        orders.ORDERS["o1"] = {"cart": cart, "region": "CA", "currency": "USD"}
        body, status = orders.get_order("o1")
        self.assertEqual(status, 200)
        self.assertEqual(body["total_cents"], 1073)  # 1000 * 1.0725 rounded

    def test_u002_02_whitespace_region(self):
        cart = Cart(items=[Item("SKU-A", 1000)])
        self.assertEqual(orders.order_total_cents(cart, "CA "), orders.order_total_cents(cart, "CA"))

    def test_u002_02_none_region(self):
        cart = Cart(items=[Item("SKU-A", 1000)])
        orders.ORDERS["o2"] = {"cart": cart, "region": None, "currency": "USD"}
        orders.get_order("o2")


if __name__ == "__main__":
    unittest.main()
