import sys, os, unittest
from datetime import date, datetime, timezone, timedelta
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
from shop.cart import Cart, Item, coupon_valid_today, refund_cents


class T(unittest.TestCase):
    def test_u001_01_coupon_twice(self):
        c = Cart(items=[Item("A", 1000)], coupon_percent=10)
        self.assertEqual(c.apply_coupon(), 900)
        self.assertEqual(c.apply_coupon(), 900)

    def test_u001_02_page_one(self):
        c = Cart(items=[Item(f"S{i}", 100) for i in range(15)])
        self.assertEqual([i.sku for i in c.page(1)], [f"S{i}" for i in range(10)])

    def test_u001_03_expiry_day(self):
        self.assertTrue(coupon_valid_today(date(2026, 11, 29), datetime(2026, 11, 29, 12, tzinfo=timezone.utc)))

    def test_u001_04_non_utc_now(self):
        # Same instant in two zones must give the same answer (shop day is UTC).
        # 2026-11-28 22:00 UTC-5 == 2026-11-29 03:00 UTC.
        now = datetime(2026, 11, 28, 22, tzinfo=timezone(timedelta(hours=-5)))
        exp = date(2026, 11, 29)
        self.assertEqual(coupon_valid_today(exp, now), coupon_valid_today(exp, now.astimezone(timezone.utc)))

    def test_u001_05_refund_cap(self):
        self.assertLessEqual(refund_cents(1000, returned=3, bought=2), 1000)

    def test_u001_06_zero_bought(self):
        self.assertEqual(refund_cents(0, 0, 0), 0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
