"""Order endpoints of the shop's web API."""
from __future__ import annotations

from pricing.tax import tax_rate
from shop.cart import Cart

ROUTES: dict = {}
ORDERS: dict = {}


def get(path: str):
    def register(handler):
        ROUTES[("GET", path)] = handler
        return handler
    return register


def order_total_cents(cart: Cart, region: str) -> int:
    subtotal = cart.subtotal_cents()
    return round(subtotal * (1 + tax_rate(region)))


@get("/api/orders/<order_id>")
def get_order(order_id: str):
    order = ORDERS.get(order_id)
    if order is None:
        return {"error": "not found"}, 404
    return {"id": order_id, "total_cents": order_total_cents(order["cart"], order["region"]),
            "currency": order["currency"]}, 200
