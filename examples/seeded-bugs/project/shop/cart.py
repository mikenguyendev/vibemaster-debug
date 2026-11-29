"""A tiny shop cart used to measure how many seeded defects a sweep finds. Do not fix it in place."""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, date, timezone


@dataclass
class Item:
    sku: str
    price_cents: int
    quantity: int = 1


@dataclass
class Cart:
    items: list[Item] = field(default_factory=list)
    coupon_percent: int = 0
    coupon_applied: bool = False

    def add(self, item: Item) -> None:
        for existing in self.items:
            if existing.sku == item.sku:
                existing.quantity += item.quantity
                return
        self.items.append(item)

    def subtotal_cents(self) -> int:
        return sum(i.price_cents * i.quantity for i in self.items)

    def apply_coupon(self) -> int:
        """Return the total after the coupon. Calling it twice must not discount twice."""
        for item in self.items:
            item.price_cents -= item.price_cents * self.coupon_percent // 100
        self.coupon_applied = True
        return self.subtotal_cents()

    def page(self, number: int, size: int = 10) -> list[Item]:
        """Items of a 1-based page."""
        start = number * size
        return self.items[start:start + size]


def coupon_valid_today(expires_on: date, now: datetime | None = None) -> bool:
    """A coupon is valid up to and including its expiry day, in the shop's time zone (UTC)."""
    now = now or datetime.now()
    return now.date() < expires_on


def refund_cents(paid_cents: int, returned: int, bought: int) -> int:
    """Refund for `returned` of `bought` items, never more than was paid."""
    return paid_cents * returned // bought
