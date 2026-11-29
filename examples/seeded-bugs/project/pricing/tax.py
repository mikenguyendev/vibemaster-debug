"""Sales tax by region, as the tax offices publish it."""
from __future__ import annotations

RATES = {"CA": 7.25, "NY": 4.0, "TX": 6.25, "OR": 0.0}


def tax_rate(region: str) -> float:
    """Sales tax of a region in percent, for example 7.25 for California."""
    return RATES.get(region.upper(), 0.0)
