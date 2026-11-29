const base = process.cwd() + "/web/";
const { loadOrderTotal } = await import("file://" + base + "orders.js");
const { isAdmin, formatPrice } = await import("file://" + base + "session.js");

// Mirrors api/orders.py:28 response shape: id, total_cents, currency
globalThis.fetch = async () => ({ ok: true, json: async () => ({ id: "o1", total_cents: 1999, currency: "USD" }) });
try { console.log("loadOrderTotal ->", await loadOrderTotal("o1")); }
catch (e) { console.log("loadOrderTotal threw ->", e.constructor.name + ":", e.message); }

console.log("isAdmin level 10 (number) ->", isAdmin({ role: "user", level: 10 }));
console.log("isAdmin level '10' (string) ->", isAdmin({ role: "user", level: "10" }));
console.log("isAdmin level 'basic' (string) ->", isAdmin({ role: "user", level: "basic" }));
console.log("isAdmin level 3 ->", isAdmin({ role: "user", level: 3 }));

console.log("formatPrice(1500, ja-JP, JPY) ->", formatPrice(1500, "ja-JP", "JPY"));
console.log("formatPrice(1999, en-US, USD) ->", formatPrice(1999, "en-US", "USD"));
