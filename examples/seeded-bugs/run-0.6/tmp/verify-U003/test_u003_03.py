import unittest
from datetime import date, datetime, timezone

import _path  # noqa: F401
from shop.cart import coupon_valid_today


class T(unittest.TestCase):
    def test_valid_on_expiry_day(self):
        now = datetime(2026, 11, 29, 12, 0, tzinfo=timezone.utc)
        self.assertTrue(coupon_valid_today(date(2026, 11, 29), now), "coupon rejected on its own expiry day")


if __name__ == "__main__":
    unittest.main()
