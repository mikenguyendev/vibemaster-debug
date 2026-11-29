import os, sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
from api import orders
from shop.cart import Cart, Item

orders.ORDERS["t1"] = {"cart": Cart(items=[Item("SKU-A", 10000)]), "region": "CA", "currency": "USD"}
body, status = orders.ROUTES[("GET", "/api/orders/<order_id>")]("t1")
total = body["total_cents"]
print("status", status, "total_cents", total)
assert total == 10725, "assert %d == 10725" % total
print("PASS")
