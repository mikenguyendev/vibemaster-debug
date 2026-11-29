"""U001-01: tax_rate returns percent, order_total_cents treats it as a fraction."""
import os
import sys
import unittest

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
sys.path.insert(0, ROOT)

from api.orders import ORDERS, get_order, order_total_cents  # noqa: E402
from shop.cart import Cart, Item  # noqa: E402


class TestOrderTotalTax(unittest.TestCase):
    def cart(self):
        return Cart(items=[Item(sku="SKU-A", price_cents=10000)])

    def test_ca_total(self):
        self.assertEqual(order_total_cents(self.cart(), "CA"), 10725)

    def test_ny_total(self):
        self.assertEqual(order_total_cents(self.cart(), "NY"), 10400)

    def test_tx_total(self):
        self.assertEqual(order_total_cents(self.cart(), "TX"), 10625)

    def test_get_order_endpoint(self):
        ORDERS["o-test"] = {"cart": self.cart(), "region": "CA", "currency": "USD"}
        try:
            body, status = get_order("o-test")
        finally:
            ORDERS.pop("o-test", None)
        self.assertEqual(status, 200)
        self.assertEqual(body["total_cents"], 10725)


if __name__ == "__main__":
    unittest.main()
