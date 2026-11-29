import test from "node:test";
import assert from "node:assert/strict";
import { loadOrderTotal } from "../../../web/orders.js";

test("loadOrderTotal renders the total returned by GET /api/orders/<id>", async () => {
  // Body shape copied from api/orders.py:28 (a 1073-cent order)
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ id: "o1", total_cents: 1073, currency: "USD" }) });
  const text = await loadOrderTotal("o1");
  assert.equal(text, "USD 10.73");
});

test("renaming the field alone still shows 100x the price", async () => {
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ id: "o1", total: 1073, currency: "USD" }) });
  const text = await loadOrderTotal("o1");
  assert.equal(text, "USD 10.73");
});
