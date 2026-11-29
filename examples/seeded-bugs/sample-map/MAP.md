# Project map

Built by `vmd map` (VibeMaster Debug 0.4.0) from the plan of 2026-11-29T19:06:34Z, level `full`: 5 files, 130 lines, 4 modules (directories at depth 1). No model was asked to draw it: modules, edges, coverage and defects come from the plan, the ledger, a symbol scan, route patterns and the verified findings; what each file does comes from the agents' summaries (5 of 5 files have one).

Colour: red, orange, yellow = the worst confirmed defect in the module (high, medium, low); green = every line reviewed and no defect confirmed; grey = not every line reviewed. Solid arrow = code uses a name defined there; dotted = HTTP calls by path prefix.

```mermaid
flowchart LR
  m0["api<br/>1 file, 29 lines<br/>2 defects (1 high)"]
  m1["pricing<br/>1 file, 9 lines<br/>1 defect"]
  m2["shop<br/>1 file, 52 lines<br/>5 defects (1 high)"]
  m3["web<br/>2 files, 40 lines<br/>5 defects"]
  m0 -->|"tax_rate"| m1
  m0 -->|"Cart, subtotal_cents"| m2
  m3 -. "HTTP /api/orders" .-> m0
  classDef high fill:#f8d7da,stroke:#b02a37,color:#111
  classDef medium fill:#ffe8cc,stroke:#c76b00,color:#111
  classDef low fill:#fff3bf,stroke:#8f7500,color:#111
  classDef clean fill:#d3f9d8,stroke:#2b8a3e,color:#111
  classDef unreviewed fill:#e9ecef,stroke:#868e96,color:#111
  class m0 high
  class m1 low
  class m2 high
  class m3 medium
```

## Modules

| Module | Files | Lines | Reviewed | Confirmed defects (high/medium/low) | What it does |
|---|---|---|---|---|---|
| `api` | 1 | 29 | 29/29 | 1/1/0 | Defines the shop's order endpoint and a small route registry. |
| `pricing` | 1 | 9 | 9/9 | 0/0/1 | Holds a built-in table of sales tax rates, in percent, for four region codes (CA, NY, TX, OR). |
| `shop` | 1 | 52 | 52/52 | 1/4/0 | In-memory shopping cart: holds items with SKU, price and quantity, merges repeated SKUs, computes subtotal, applies a percentage coupon, pages items, checks coupon expiry and computes partial refunds. |
| `web` | 2 | 40 | 40/40 | 0/3/2 | Fetches one order from the shop API and returns its total as a currency-prefixed string, such as "USD 12.50". Browser session helpers: signs a user in or out, keeps the auth token in localStorage, caches each user's orders in memory, checks for admin role and formats cent amounts as currency. |

## Code dependencies between modules

| From | To | Names used |
|---|---|---|
| `api` | `pricing` | tax_rate |
| `api` | `shop` | Cart, subtotal_cents |

## HTTP calls between modules

| Client | Server | Path prefix | Calls | Routes |
|---|---|---|---|---|
| `web` | `api` | `/api/orders` | web/orders.js:4 /api/orders/${encodeURIComponent(orderId)} | api/orders.py:23 /api/orders/<order_id> |

## External systems (from the summaries)

| Kind | Name | Used by |
|---|---|---|
| http | `auth API` | web/session.js |
| http | `orders API` | web/orders.js |
| http | `users orders API` | web/session.js |
| other | `localStorage token` | web/session.js |

## Defects on the map

| ID | Severity | Verdict | Where | Crosses | Title |
|---|---|---|---|---|---|
| U001-01 | high | confirmed | `api/orders.py:20` | api → pricing | order_total_cents treats the tax rate (a percentage) as a fraction, multiplying the subtotal by 8.25 instead of 1.0725 for California |
| U003-01 | high | confirmed | `shop/cart.py:34` | shop → api | apply_coupon discounts again on every call because it never checks coupon_applied, and it permanently rewrites item prices |
| C001-01 | medium | confirmed | `web/orders.js:7` | web → api | Client reads `order.total` as a decimal amount, but the server sends `total_cents` as integer cents, so every successful order load throws. |
| U001-02 | medium | confirmed | `api/orders.py:28` | web → api | GET /api/orders response field total_cents does not match the frontend, which reads order.total and formats it as a decimal amount |
| U003-02 | medium | confirmed | `shop/cart.py:40` | - | page() treats the documented 1-based page number as 0-based, skipping the first page of items |
| U003-03 | medium | confirmed | `shop/cart.py:47` | - | coupon_valid_today rejects a coupon on its expiry day (uses < instead of <=) |
| U003-04 | medium | confirmed | `shop/cart.py:46` | - | coupon_valid_today uses the server's local time (datetime.now()) instead of UTC, the shop's stated time zone |
| U003-05 | medium | confirmed | `shop/cart.py:52` | - | refund_cents can refund more than was paid and crashes when bought is 0 |
| U004-02 | medium | confirmed | `web/session.js:13` | - | signOut does not clear the module-level orders cache, so one user's orders stay in memory and are served after sign-out or account switch |
| U004-04 | medium | confirmed | `web/session.js:31` | api → web | formatPrice always divides by 100, which is wrong for currencies without two minor digits (JPY, KRW, KWD, BHD) |
| U002-02 | low | confirmed | `pricing/tax.py:9` | api → pricing | Unknown or malformed region silently gets 0% tax instead of being rejected |
| U004-03 | low | confirmed | `web/session.js:27` | - | isAdmin compares level against the string "5", which becomes a lexicographic comparison when level is a string |
| U004-05 | low | confirmed | `web/session.js:14` | - | signOut fires the server sign-out without awaiting or handling it, so a failed sign-out is silent and the server session may stay valid |

## Files

### `api`

- `api/orders.py` (29 lines, python): Defines the shop's order endpoint and a small route registry. It computes an order's total in cents including regional tax, and returns the order or a 404 error from an in-memory order table.
  - provides: get(path): decorator that stores the handler in ROUTES under ("GET", path); order_total_cents(cart, region): int, subtotal plus tax rounded to cents; GET /api/orders/<order_id>: get_order returns order id, total_cents and currency, or 404 error

### `pricing`

- `pricing/tax.py` (9 lines, python): Holds a built-in table of sales tax rates, in percent, for four region codes (CA, NY, TX, OR). Looks up a region's rate case-insensitively and returns 0.0 for any unknown code.
  - provides: tax_rate(region: str): float - sales tax in percent for the region code, 0.0 if unknown

### `shop`

- `shop/cart.py` (52 lines, python): In-memory shopping cart: holds items with SKU, price and quantity, merges repeated SKUs, computes subtotal, applies a percentage coupon, pages items, checks coupon expiry and computes partial refunds.
  - provides: Item(sku, price_cents, quantity=1): dataclass for one cart line; Cart.add(item): None, merges quantity into an existing SKU or appends; Cart.subtotal_cents(): int, sum of price times quantity; Cart.apply_coupon(): int, lowers item prices by coupon_percent and returns the new subtotal; Cart.page(number, size=10): list of Item, 1-based page slice; coupon_valid_today(expires_on, now=None): bool, true while today's date is before expires_on; refund_cents(paid_cents, returned, bought): int, prorated refund in cents

### `web`

- `web/orders.js` (8 lines, javascript): Fetches one order from the shop API and returns its total as a currency-prefixed string, such as "USD 12.50". Throws if the API response is not OK.
  - provides: loadOrderTotal(orderId): Promise<string> - formatted order total
  - talks to: http orders API
- `web/session.js` (32 lines, javascript): Browser session helpers: signs a user in or out, keeps the auth token in localStorage, caches each user's orders in memory, checks for admin role and formats cent amounts as currency.
  - provides: signIn(api, email, password): Promise<user> - posts credentials, stores token, sets current user; signOut(api): void - posts sign-out, clears token and current user; loadOrders(api, userId): Promise<orders> - fetches a user's orders, cached per user; isAdmin(user): boolean - true for role admin or a level above "5"; formatPrice(cents, locale, currency): string - formats cents as a currency amount
  - talks to: http auth API, http users orders API, other localStorage token

## Limits

- Code edges come from a textual symbol scan: a file that uses a name defined in another file (names defined in more than 3 places are left out). Dynamic calls, dependency injection, reflection, plugins and names built at run time are missed; a common name can match wrongly.
- HTTP edges come from route and client-call patterns of common frameworks, matched by path prefix. Generated clients, gRPC stubs and message queues are found only through spec files or the summaries.
- External systems (databases, queues, other services, environment variables) come only from the agents' summaries, so they are as complete as those summaries.
- The map covers the files of the plan. Plan with --level full for the whole project.

## Use it elsewhere

`.vmd/model.json` is the same map as data (format `vibemaster-debug.map` version 1, described in the skill's `references/map.md`). Any diagram tool or skill can draw it, for example an architecture or data-flow diagram. `.vmd/map.dot` renders with Graphviz: `dot -Tsvg .vmd/map.dot -o map.svg`.
