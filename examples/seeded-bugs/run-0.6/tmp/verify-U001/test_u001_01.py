import os, sys, unittest
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
from api.orders import ORDERS, ROUTES
from shop.cart import Cart, Item


class T(unittest.TestCase):
    def test_ca_total(self):
        ORDERS["o1"] = {"cart": Cart(items=[Item("SKU-A", 10000)]), "region": "CA", "currency": "USD"}
        body, status = ROUTES[("GET", "/api/orders/<order_id>")]("o1")
        self.assertEqual(status, 200)
        self.assertEqual(body["total_cents"], 10725, "CA tax rate in percent was applied as a fraction")


if __name__ == "__main__":
    unittest.main()
