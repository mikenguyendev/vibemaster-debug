# VibeMaster Debug report

Coverage: 5 of 5 planned ranges have a verdict (complete). Spend recorded: 2815007 tokens, USD 3.38 over 10 agent runs. See `vmd spend`.

Claims: 15 (2 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 2 | 8 | 3 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 0 | 0 |
| unverified | 0 | 0 | 0 | 0 |

`confirmed` at medium or high has a failing test, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Location | Title |
|---|---|---|---|---|---|
| U001-01 | confirmed | high | red_test | `api/orders.py:20` | order_total_cents treats the tax rate (a percentage) as a fraction, multiplying the subtotal by 8.25 instead of 1.0725 for California |
| U003-01 | confirmed | high | red_test | `shop/cart.py:34` | apply_coupon discounts again on every call because it never checks coupon_applied, and it permanently rewrites item prices |
| C001-01 | confirmed | medium | red_test | `web/orders.js:7` | Client reads `order.total` as a decimal amount, but the server sends `total_cents` as integer cents, so every successful order load throws. |
| U001-02 | confirmed | medium | red_test | `api/orders.py:28` | GET /api/orders response field total_cents does not match the frontend, which reads order.total and formats it as a decimal amount |
| U003-02 | confirmed | medium | red_test | `shop/cart.py:40` | page() treats the documented 1-based page number as 0-based, skipping the first page of items |
| U003-03 | confirmed | medium | red_test | `shop/cart.py:47` | coupon_valid_today rejects a coupon on its expiry day (uses < instead of <=) |
| U003-04 | confirmed | medium | red_test | `shop/cart.py:46` | coupon_valid_today uses the server's local time (datetime.now()) instead of UTC, the shop's stated time zone |
| U003-05 | confirmed | medium | red_test | `shop/cart.py:52` | refund_cents can refund more than was paid and crashes when bought is 0 |
| U004-02 | confirmed | medium | red_test | `web/session.js:13` | signOut does not clear the module-level orders cache, so one user's orders stay in memory and are served after sign-out or account switch |
| U004-04 | confirmed | medium | red_test | `web/session.js:31` | formatPrice always divides by 100, which is wrong for currencies without two minor digits (JPY, KRW, KWD, BHD) |
| U002-02 | confirmed | low | red_test | `pricing/tax.py:9` | Unknown or malformed region silently gets 0% tax instead of being rejected |
| U004-03 | confirmed | low | red_test | `web/session.js:27` | isAdmin compares level against the string "5", which becomes a lexicographic comparison when level is a string |
| U004-05 | confirmed | low | red_test | `web/session.js:14` | signOut fires the server sign-out without awaiting or handling it, so a failed sign-out is silent and the server session may stay valid |
