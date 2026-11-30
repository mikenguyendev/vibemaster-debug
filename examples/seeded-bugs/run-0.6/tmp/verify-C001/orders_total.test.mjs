import { test } from "node:test";
import assert from "node:assert/strict";
import { loadOrderTotal } from "../../../web/orders.js";

// Response body exactly as api/orders.py:28 get_order builds it for a 200.
const body = { id: "o-1", total_cents: 1234, currency: "USD" };

test("loadOrderTotal renders the total_cents body returned by GET /api/orders/<id>", async () => {
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => body });
  let shown, error;
  try { shown = await loadOrderTotal("o-1"); } catch (e) { error = e; }
  assert.equal(error, undefined, `loadOrderTotal threw on a 200 response with total_cents: ${error && error.message}`);
  assert.equal(shown, "USD 12.34", "order page shows the wrong total for 1234 cents");
});
