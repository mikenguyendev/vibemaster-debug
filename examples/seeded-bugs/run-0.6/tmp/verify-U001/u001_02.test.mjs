import test from "node:test";
import assert from "node:assert/strict";
import { loadOrderTotal } from "../../../web/orders.js";

test("order page shows total from API response shape", async () => {
  // Stub fetch with the exact body shape get_order returns (api/orders.py:28).
  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({ id: "o1", total_cents: 10725, currency: "USD" }),
  });
  let result;
  let err;
  try {
    result = await loadOrderTotal("o1");
  } catch (e) {
    err = e;
  }
  assert.equal(err, undefined, "loadOrderTotal threw because the API sends total_cents, not total: " + (err && err.message));
  assert.equal(result, "USD 107.25");
});
