import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3]))
from shop.cart import Cart, Item
from api.orders import ORDERS, ROUTES, order_total_cents


def test_ca_total_applies_7_25_percent():
    cart = Cart(items=[Item(sku="sku-a", price_cents=1000)])
    # 1000 * 1.0725 = 1072.5; Python round() (banker's) gives 1072
    assert order_total_cents(cart, "CA") == 1072


def test_get_order_endpoint_total_ny():
    ORDERS["t1"] = {"cart": Cart(items=[Item(sku="sku-a", price_cents=1000)]), "region": "NY", "currency": "USD"}
    try:
        body, status = ROUTES[("GET", "/api/orders/<order_id>")]("t1")
        assert status == 200
        assert body["total_cents"] == 1040
    finally:
        ORDERS.pop("t1", None)
