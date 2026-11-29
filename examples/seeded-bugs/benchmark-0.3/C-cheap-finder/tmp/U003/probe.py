import sys, os
sys.path.insert(0, os.getcwd())
from datetime import date, datetime
from shop.cart import Cart, Item, coupon_valid_today, refund_cents

c = Cart(items=[Item("A", 1000)], coupon_percent=10)
print("coupon once :", c.apply_coupon())
print("coupon twice:", c.apply_coupon())

cart = Cart(items=[Item("s%d" % i, 100) for i in range(25)])
print("page(0) first sku:", cart.page(0)[0].sku, "len", len(cart.page(0)))
print("page(1) first sku:", cart.page(1)[0].sku)

exp = date(2026, 11, 29)
print("valid on expiry day:", coupon_valid_today(exp, datetime(2026, 11, 29, 12, 0)))
print("valid day before:", coupon_valid_today(exp, datetime(2026, 11, 28, 12, 0)))

print("refund returned>bought:", refund_cents(1000, 3, 2))
try:
    refund_cents(1000, 1, 0)
except Exception as e:
    print("refund bought=0 ->", type(e).__name__)
