# VibeMaster Debug report

Coverage: 2 of 2 planned ranges have a verdict (complete).

Claims: 12 (0 duplicates merged).

| Verdict | high | medium | low | info |
|---|---|---|---|---|
| confirmed | 1 | 5 | 5 | 1 |
| awaiting_second_opinion | 0 | 0 | 0 | 0 |
| disputed | 0 | 0 | 0 | 0 |
| needs_owner | 0 | 0 | 0 | 0 |
| rejected | 0 | 0 | 0 | 0 |
| unverified | 0 | 0 | 0 | 0 |

`confirmed` at medium or high has a failing test, or proof without a test (poc, trace, static) that a second blind verifier also confirmed. `awaiting_second_opinion`: run `vmd run --role verifier2`. `disputed`: the two verifiers disagree; read both reasons.

Every planned line was reviewed when coverage is complete. That is not a claim that no defect remains.

| ID | Verdict | Severity | Evidence | Location | Title |
|---|---|---|---|---|---|
| U001-01 | confirmed | high | red_test | `shop/cart.py:34` | apply_coupon discounts again on every call, ignoring coupon_applied |
| U001-02 | confirmed | medium | red_test | `shop/cart.py:40` | page() treats a 1-based page number as 0-based and skips the first page |
| U001-03 | confirmed | medium | red_test | `shop/cart.py:47` | coupon_valid_today rejects a coupon on its expiry day (uses < instead of <=) |
| U001-05 | confirmed | medium | red_test | `shop/cart.py:52` | refund_cents can refund more than was paid when returned > bought |
| U002-01 | confirmed | medium | red_test | `web/session.js:3` | signOut (and signIn) never clears the module-level orders cache, so one user's orders stay in memory and are served after sign-out / account switch |
| U002-02 | confirmed | medium | red_test | `web/session.js:27` | isAdmin compares level against the string "5", so string levels compare lexicographically ("10" is not > "5", "6"-"9" are) |
| U001-04 | confirmed | low | red_test | `shop/cart.py:46` | coupon_valid_today uses the server's local time, not the shop's UTC day |
| U001-06 | confirmed | low | red_test | `shop/cart.py:52` | refund_cents raises ZeroDivisionError when bought is 0 |
| U002-03 | confirmed | low |  | `web/session.js:14` | signOut does not await or handle the sign-out request, so failures are unhandled and the server session may stay valid |
| U002-04 | confirmed | low | red_test | `web/session.js:31` | formatPrice always divides by 100, giving wrong amounts for currencies without 2 minor units (JPY, KRW, KWD, BHD) |
| U002-05 | confirmed | low |  | `web/session.js:20` | loadOrders caches only resolved results, so concurrent calls for the same user issue duplicate requests and the last one overwrites the cache |
| U002-06 | confirmed | info |  | `web/session.js:9` | Auth token stored in localStorage is readable by any script on the origin |
