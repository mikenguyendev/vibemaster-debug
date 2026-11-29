// U004-01: API (api/orders.py:28) returns total_cents; web/orders.js:7 reads order.total.
import assert from "node:assert/strict";
import { loadOrderTotal } from "../../../web/orders.js";

globalThis.fetch = async () => ({
  ok: true,
  status: 200,
  json: async () => ({ id: "o-test", total_cents: 10725, currency: "USD" }),
});

let text;
try {
  text = await loadOrderTotal("o-test");
} catch (e) {
  assert.fail(`loadOrderTotal threw: ${e}`);
}
assert.equal(text, "USD 107.25");
console.log("PASS");
