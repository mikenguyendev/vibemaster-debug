import os
import sys

sys.path.insert(0, os.getcwd())
from shop.cart import Cart, Item
from api.orders import order_total_cents

cart = Cart(items=[Item(sku="SKU-A", price_cents=1000)])
expected = round(1000 * (1 + 7.25 / 100))
print("expected", expected)
got = order_total_cents(cart, "CA")
assert got == expected, f"assert {got} == {expected}"
