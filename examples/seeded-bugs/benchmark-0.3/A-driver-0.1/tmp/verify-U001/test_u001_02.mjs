// U001-02: API sends total_cents (integer cents), loadOrderTotal reads order.total.
// Fake fetch returns the exact body shape api/orders.py:28 produces.
import assert from "node:assert/strict";
import { loadOrderTotal } from "../../../web/orders.js";

globalThis.fetch = async () => ({
  ok: true,
  status: 200,
  json: async () => ({ id: "o-test", total_cents: 10725, currency: "USD" }),
});

const text = await loadOrderTotal("o-test"); // throws TypeError on current code
assert.equal(text, "USD 107.25");
console.log("PASS");
