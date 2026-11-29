import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
sys.dont_write_bytecode = True

from shop.cart import Cart, Item
from api.orders import ORDERS, get_order, order_total_cents


def make_cart():
    cart = Cart()
    cart.add(Item("SKU-1", 1000))
    return cart


def test_ca_total():
    total = order_total_cents(make_cart(), "CA")
    assert total == 1072, f"assert {total} == 1072"


def test_route_ny():
    ORDERS["o1"] = {"cart": make_cart(), "region": "NY", "currency": "USD"}
    body, status = get_order("o1")
    got = body["total_cents"]
    assert got == 1040, f"assert {got} == 1040"


def test_or_unaffected():
    total = order_total_cents(make_cart(), "OR")
    assert total == 1000, f"assert {total} == 1000"


if __name__ == "__main__":
    fails = 0
    for t in (test_ca_total, test_route_ny, test_or_unaffected):
        try:
            t()
            print("PASS", t.__name__)
        except AssertionError as e:
            fails += 1
            print("FAIL", t.__name__, e)
    sys.exit(1 if fails else 0)
