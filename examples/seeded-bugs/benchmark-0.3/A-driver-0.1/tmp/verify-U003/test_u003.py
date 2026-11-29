import os, sys, unittest
from datetime import date, datetime, timezone, timedelta
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
from shop.cart import Cart, Item, coupon_valid_today, refund_cents


class U003_01(unittest.TestCase):
    def test_apply_coupon_twice_discounts_once(self):
        cart = Cart(items=[Item("SKU-A", 1000)], coupon_percent=10)
        self.assertEqual(cart.apply_coupon(), 900)
        self.assertEqual(cart.apply_coupon(), 900)


class U003_02(unittest.TestCase):
    def test_page_one_is_first_page(self):
        cart = Cart(items=[Item(f"SKU-{i}", 100) for i in range(12)])
        self.assertEqual([i.sku for i in cart.page(1)], [f"SKU-{i}" for i in range(10)])


class U003_03(unittest.TestCase):
    def test_valid_on_expiry_day(self):
        now = datetime(2026, 11, 29, 12, 0, tzinfo=timezone.utc)
        self.assertTrue(coupon_valid_today(date(2026, 11, 29), now))


class U003_04(unittest.TestCase):
    def test_aware_non_utc_now_is_judged_in_utc(self):
        # 2026-12-01 05:00 +09:00 == 2026-11-30 20:00 UTC -> still the expiry day in UTC.
        now = datetime(2026, 12, 1, 5, 0, tzinfo=timezone(timedelta(hours=9)))
        self.assertTrue(coupon_valid_today(date(2026, 11, 30), now))


class U003_05(unittest.TestCase):
    def test_refund_capped_at_paid(self):
        self.assertLessEqual(refund_cents(1000, returned=3, bought=2), 1000)

    def test_refund_zero_bought_does_not_crash(self):
        self.assertEqual(refund_cents(0, 0, 0), 0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
