# VibeMaster Debug report

Coverage: 5 of 5 planned ranges have a verdict (complete). Spend recorded: 3535245 tokens, USD 2.00 over 10 agent runs. See `vmd spend`.

Claims: 14 (0 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 2 | 8 | 4 | 0 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 0 | 0 |
| unverified | 0 | 0 | 0 | 0 |

`confirmed` at medium or high has a failing test, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Location | Title |
|---|---|---|---|---|---|
| U001-01 | confirmed | high | red_test | `api/orders.py:20` | order_total_cents treats the tax rate as a fraction, but tax_rate returns percent, so tax is multiplied about 100 times too large |
| U002-01 | confirmed | high | red_test | `pricing/tax.py:9` | tax_rate returns percent (7.25 for CA) but order_total_cents uses it as a fraction, so taxed totals are multiplied by 8.25 instead of 1.0725 |
| C001-01 | confirmed | medium | red_test | `web/orders.js:7` | The client reads `order.total` as a decimal amount, but the server sends `total_cents` as an integer number of cents, so every order total fails to render. |
| U003-01 | confirmed | medium | red_test | `shop/cart.py:34` | apply_coupon discounts item prices again on every call, contrary to its docstring |
| U003-02 | confirmed | medium | red_test | `shop/cart.py:40` | Cart.page treats its page number as 0-based, so page 1 skips the first page of items |
| U003-03 | confirmed | medium | red_test | `shop/cart.py:47` | coupon_valid_today rejects a coupon on its expiry day, although the docstring says the expiry day is valid |
| U003-05 | confirmed | medium | red_test | `shop/cart.py:52` | refund_cents has no upper bound, so returning more items than were bought refunds more than was paid |
| U004-01 | confirmed | medium | red_test | `web/orders.js:7` | loadOrderTotal reads order.total, which the API never sends, so every call throws a TypeError |
| U004-02 | confirmed | medium | red_test | `web/session.js:20` | loadOrders caches each user's orders in module memory with no invalidation, so later changes never appear in the session |
| U004-03 | confirmed | medium | red_test | `web/session.js:27` | isAdmin compares level as a string when the API sends a string, so non-numeric levels count as admin |
| U003-04 | confirmed | low | red_test | `shop/cart.py:46` | coupon_valid_today uses the server's local clock, although its docstring says the shop's time zone is UTC |
| U003-06 | confirmed | low | red_test | `shop/cart.py:52` | refund_cents raises ZeroDivisionError when bought is 0 |
| U004-04 | confirmed | low |  | `web/session.js:14` | signOut does not await or catch the server sign-out, so a failed request leaves the server session valid and produces an unhandled rejection |
| U004-05 | confirmed | low |  | `web/session.js:31` | formatPrice divides by 100 for every currency, so zero-decimal currencies display 100 times too low |
