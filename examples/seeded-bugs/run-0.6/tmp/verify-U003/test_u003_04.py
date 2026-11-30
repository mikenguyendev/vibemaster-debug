import unittest
from datetime import date, datetime, timedelta, timezone

import _path  # noqa: F401
from shop.cart import coupon_valid_today


class T(unittest.TestCase):
    def test_uses_utc_day_for_aware_now(self):
        # 2026-11-30 01:00 +09:00 is 2026-11-29 16:00 UTC: the expiry day in the shop's zone.
        now = datetime(2026, 11, 30, 1, 0, tzinfo=timezone(timedelta(hours=9)))
        self.assertTrue(coupon_valid_today(date(2026, 11, 29), now), "validity decided on caller's local day, not the UTC day")


if __name__ == "__main__":
    unittest.main()
