# VibeMaster Debug report

Coverage: 5 of 5 planned ranges have a verdict (complete). Spend recorded: 3108087 tokens, USD 3.56 over 10 agent runs. See `vmd spend`.

Claims: 14 (2 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 1 | 7 | 4 | 0 |
| awaiting_proof | 0 | 0 | 0 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 0 | 0 |
| unverified | 0 | 0 | 0 | 0 |

Proof: `driver`. Of 12 red tests the verifiers reported, the driver ran each and saw 12 fail with the claimed assertion; 0 claims were refuted (listed below).

`confirmed` at medium or high has a failing test that the driver ran and saw fail, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_proof`: run `vmd prove --all`. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Proof | Location | Title |
|---|---|---|---|---|---|---|
| U001-01 | confirmed | high | red_test | driver-observed | `api/orders.py:20` | order_total_cents treats the tax rate in percent as a fraction, so a CA order is charged 8.25x its subtotal instead of 1.0725x |
| C001-01 | confirmed | medium | red_test | driver-observed | `web/orders.js:7` | The order page reads `order.total` as a decimal amount, but GET /api/orders/<id> returns `total_cents` as integer cents, so every successful load throws a TypeError. |
| U001-02 | confirmed | medium | red_test | driver-observed | `api/orders.py:28` | The order API returns 'total_cents' but the order page reads 'order.total', so loading any order total throws |
| U003-01 | confirmed | medium | red_test | driver-observed | `shop/cart.py:34` | Cart.apply_coupon discounts again on every call because it never checks coupon_applied and mutates item prices in place |
| U003-02 | confirmed | medium | red_test | driver-observed | `shop/cart.py:40` | Cart.page treats its 1-based page number as 0-based, so page 1 skips the first page of items |
| U003-03 | confirmed | medium | red_test | driver-observed | `shop/cart.py:47` | coupon_valid_today rejects a coupon on its expiry day (uses < instead of <=) |
| U003-05 | confirmed | medium | red_test | driver-observed | `shop/cart.py:52` | refund_cents can refund more than was paid when returned > bought, and crashes when bought is 0 |
| U004-02 | confirmed | medium | red_test | driver-observed | `web/session.js:20` | The orders cache is never cleared on sign-out or sign-in, so one user's orders survive into the next session and are served without a server check |
| U003-04 | confirmed | low | red_test | driver-observed | `shop/cart.py:46` | coupon_valid_today uses naive local datetime.now() and the caller's tz as-is instead of the shop's UTC day |
| U004-03 | confirmed | low | red_test | driver-observed | `web/session.js:27` | isAdmin compares user.level with the string "5", which is lexicographic when level is a string ("10" is not admin, "9" is) and crashes on a null user |
| U004-04 | confirmed | low | red_test | driver-observed | `web/session.js:14` | signOut does not await the sign-out request, so a failed request is an unhandled rejection and the server session may stay valid |
| U004-05 | confirmed | low | red_test | driver-observed | `web/session.js:31` | formatPrice always divides by 100, so currencies with 0 or 3 minor units are shown wrong |
