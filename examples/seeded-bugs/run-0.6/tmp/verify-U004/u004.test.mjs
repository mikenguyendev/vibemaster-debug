import { test } from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  setItem(k, v) { store.set(k, v); },
  removeItem(k) { store.delete(k); },
  getItem(k) { return store.has(k) ? store.get(k) : null; },
};

const orders = await import("../../../web/orders.js");
const session = await import("../../../web/session.js");

test("U004-01 loadOrderTotal with the API's real response shape", async () => {
  // Shape returned by api/orders.py:28
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ id: "o1", total_cents: 1999, currency: "USD" }) });
  let result, error;
  try { result = await orders.loadOrderTotal("o1"); } catch (e) { error = e; }
  assert.equal(error && error.message, undefined, "U004-01 loadOrderTotal threw on total_cents response: order.total is undefined");
  assert.equal(result, "USD 19.99");
});

test("U004-02 orders cache survives sign-out", async () => {
  let gets = 0;
  const api = {
    post: async (p) => (p === "/auth/sign-in" ? { user: { id: "u-a" }, token: "t" } : {}),
    get: async () => { gets++; return [{ id: gets }]; },
  };
  await session.signIn(api, "user@example.com", "pw");
  await session.loadOrders(api, "u-a");
  session.signOut(api);
  await session.signIn(api, "user@example.com", "pw");
  await session.loadOrders(api, "u-a");
  assert.equal(gets, 2, "U004-02 orders after sign-out came from the old session's cache");
});

test("U004-03 isAdmin with string level 10", () => {
  assert.equal(session.isAdmin({ role: "staff", level: "10" }), true, "U004-03 level '10' compared lexicographically to '5' is not admin");
});

test("U004-03b isAdmin null user", () => {
  assert.doesNotThrow(() => session.isAdmin(null), "U004-03 isAdmin(null) throws TypeError");
});

test("U004-04 signOut leaves failed request unhandled", async () => {
  const unhandled = [];
  const h = (r) => unhandled.push(r);
  process.on("unhandledRejection", h);
  const api = { post: () => Promise.reject(new Error("network down")) };
  session.signOut(api);
  await new Promise((r) => setTimeout(r, 20));
  process.off("unhandledRejection", h);
  assert.equal(unhandled.length, 0, "U004-04 signOut left the failed sign-out request as an unhandled rejection");
});

test("U004-05 formatPrice JPY", () => {
  assert.equal(session.formatPrice(500, "en-US", "JPY"), "¥500", "U004-05 formatPrice divides JPY (0 minor units) by 100");
});
