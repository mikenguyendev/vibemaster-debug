import sys, os, unittest
from datetime import date, datetime, timezone
sys.path.insert(0, os.getcwd())
from shop.cart import Cart, Item, coupon_valid_today, refund_cents
import shop.cart as cartmod


class FakeDT(datetime):
    """datetime.now() returns 2026-11-28 18:00 local (= 2026-11-29 02:00 UTC on a Los Angeles host)."""
    @classmethod
    def now(cls, tz=None):
        utc = datetime(2026, 11, 29, 2, 0, tzinfo=timezone.utc)
        if tz is None:
            return datetime(2026, 11, 28, 18, 0)
        return utc.astimezone(tz)


class T(unittest.TestCase):
    def test_01_apply_coupon_twice(self):
        c = Cart(items=[Item("a", 1000)], coupon_percent=10)
        self.assertEqual(c.apply_coupon(), 900)
        self.assertEqual(c.apply_coupon(), 900)

    def test_02_page_one_is_first(self):
        c = Cart(items=[Item(f"s{i}", 100) for i in range(25)])
        self.assertEqual([i.sku for i in c.page(1)], [f"s{i}" for i in range(10)])

    def test_03_expiry_day_valid(self):
        self.assertTrue(coupon_valid_today(date(2026, 11, 29), datetime(2026, 11, 29, 12, 0)))

    def test_04_uses_utc(self):
        # Asia/Tokyo host: UTC 2026-11-28 20:00 is local 2026-11-29 05:00.
        class TokyoDT(datetime):
            @classmethod
            def now(cls, tz=None):
                utc = datetime(2026, 11, 28, 20, 0, tzinfo=timezone.utc)
                if tz is None:
                    return datetime(2026, 11, 29, 5, 0)
                return utc.astimezone(tz)
        orig = cartmod.datetime
        cartmod.datetime = TokyoDT
        try:
            exp = date(2026, 11, 29)
            implicit = coupon_valid_today(exp)
            explicit_utc = coupon_valid_today(exp, TokyoDT.now(timezone.utc))
            # The implicit clock must be the shop's UTC clock.
            self.assertEqual(implicit, explicit_utc)
        finally:
            cartmod.datetime = orig

    def test_05_refund_capped(self):
        self.assertLessEqual(refund_cents(1000, 3, 2), 1000)

    def test_06_zero_bought(self):
        try:
            refund_cents(1000, 1, 0)
        except ZeroDivisionError as e:
            self.fail(f"ZeroDivisionError: {e}")


unittest.main(verbosity=2)
