# VibeMaster Debug report

Coverage: 5 of 5 ranges have a verdict (complete).

Claims: 13 (0 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 3 | 6 | 4 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 0 | 0 |
| unverified | 0 | 0 | 0 | 0 |

Every line in scope was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Location | Title |
|---|---|---|---|---|
| U001-01 | confirmed | high | `api/orders.py:20` | order_total_cents treats a percentage tax rate as a fraction, charging 8.25x the subtotal in California |
| U002-01 | confirmed | high | `pricing/tax.py:9` | tax_rate returns a percentage (7.25) but order_total_cents uses it as a fraction, multiplying totals by 8.25 instead of 1.0725 |
| U003-01 | confirmed | high | `shop/cart.py:34` | apply_coupon discounts again on every call although its docstring requires it to be idempotent; coupon_applied is set but never checked |
| U001-02 | confirmed | medium | `api/orders.py:28` | API returns total_cents but the order page reads order.total, so the order total never renders |
| U003-02 | confirmed | medium | `shop/cart.py:40` | page() treats its 1-based page number as 0-based, so page 1 returns the second page and the first page is unreachable |
| U003-03 | confirmed | medium | `shop/cart.py:47` | coupon_valid_today rejects a coupon on its expiry day although it must be valid up to and including that day |
| U003-05 | confirmed | medium | `shop/cart.py:52` | refund_cents can refund more than was paid when returned exceeds bought, and crashes when bought is 0 |
| U004-01 | confirmed | medium | `web/orders.js:7` | loadOrderTotal reads order.total, but the API returns total_cents, so every successful order load throws a TypeError |
| U004-02 | confirmed | medium | `web/session.js:3` | The module-level orders cache is never cleared on sign-out or user switch, so one user's orders stay readable in the same tab after the next user signs in |
| U003-04 | confirmed | low | `shop/cart.py:46` | coupon_valid_today uses the server's local time, not UTC, and does not convert an aware `now` to UTC |
| U004-03 | confirmed | low | `web/session.js:27` | isAdmin compares level with the string "5", which is a lexicographic comparison when level is a string |
| U004-04 | confirmed | low | `web/session.js:31` | formatPrice always divides by 100, so currencies with 0 or 3 minor digits are shown with the wrong value |
| U004-05 | confirmed | low | `web/session.js:14` | signOut neither awaits nor handles the server sign-out call, so a failed sign-out is silent and leaves an unhandled rejection |
