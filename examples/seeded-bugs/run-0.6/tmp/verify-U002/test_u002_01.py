import os, sys, unittest
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
sys.path.insert(0, ROOT)
from api import orders
from shop.cart import Cart, Item


class TaxTotal(unittest.TestCase):
    def test_ca_total_uses_rate_as_fraction(self):
        orders.ORDERS["o1"] = {"cart": Cart(items=[Item("SKU-A", 1000)]), "region": "CA", "currency": "USD"}
        body, status = orders.get_order("o1")
        self.assertEqual(status, 200)
        total = body["total_cents"]
        self.assertIn(total, (1072, 1073),
                      "CA total %d: percent tax rate 7.25 used as a fraction" % total)


if __name__ == "__main__":
    unittest.main()
