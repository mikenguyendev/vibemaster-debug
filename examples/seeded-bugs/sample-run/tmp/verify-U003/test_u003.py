import os, sys, time, unittest
from datetime import date, datetime, timezone, timedelta
from unittest import mock

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
import shop.cart as cart_mod
from shop.cart import Cart, Item, coupon_valid_today, refund_cents


class T(unittest.TestCase):
    def test_01_coupon_twice(self):
        c = Cart(items=[Item("sku-a", 1000)], coupon_percent=10)
        self.assertEqual(c.apply_coupon(), 900)
        self.assertEqual(c.apply_coupon(), 900)

    def test_01b_subtotal_after_two_calls(self):
        c = Cart(items=[Item("sku-a", 1000)], coupon_percent=10)
        c.apply_coupon(); c.apply_coupon()
        self.assertEqual(c.subtotal_cents(), 900)

    def test_02_page_one(self):
        c = Cart(items=[Item("a", 1), Item("b", 2), Item("c", 3)])
        self.assertEqual([i.sku for i in c.page(1, size=10)], ["a", "b", "c"])

    def test_03_expiry_day(self):
        self.assertTrue(coupon_valid_today(date(2026, 11, 29),
                                           datetime(2026, 11, 29, 12, 0, tzinfo=timezone.utc)))

    def test_04a_now_none_uses_local_clock(self):
        # Fixed clock: real instant is 2026-11-29 20:00 UTC; server local (Asia/Tokyo, +09) wall time is 2026-11-30 05:00.
        # A coupon expiring 2026-11-29 is still valid in UTC (its expiry day). This keeps failing even if only
        # the < / <= bug (U003-03) is fixed, because the local date 11-30 is used.
        utc_instant = datetime(2026, 11, 29, 20, 0, tzinfo=timezone.utc)
        local_naive = datetime(2026, 11, 30, 5, 0)

        class FakeDT(datetime):
            @classmethod
            def now(cls, tz=None):
                return utc_instant.astimezone(tz) if tz is not None else local_naive

        with mock.patch.object(cart_mod, "datetime", FakeDT):
            self.assertTrue(cart_mod.coupon_valid_today(date(2026, 11, 29)))

    def test_04b_aware_now_not_converted(self):
        now = datetime(2026, 11, 30, 5, 0, tzinfo=timezone(timedelta(hours=9)))  # == 11-29 20:00 UTC
        self.assertTrue(coupon_valid_today(date(2026, 11, 29), now))

    def test_05a_over_refund(self):
        self.assertLessEqual(refund_cents(1000, returned=3, bought=2), 1000)

    def test_05b_zero_bought(self):
        self.assertEqual(refund_cents(0, 0, 0), 0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
