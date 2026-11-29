import { test } from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  setItem: (k, v) => store.set(k, v),
  removeItem: (k) => store.delete(k),
  getItem: (k) => store.get(k) ?? null,
};

const { loadOrderTotal } = await import("../../../web/orders.js");
const session = await import("../../../web/session.js");

test("U004-01 loadOrderTotal shows the total from GET /api/orders/<id>", async () => {
  // Body shape exactly as api/orders.py:28-29 returns it (total_cents is an int).
  globalThis.fetch = async () => ({ ok: true, status: 200,
    json: async () => ({ id: "o1", total_cents: 1999, currency: "USD" }) });
  const shown = await loadOrderTotal("o1");
  assert.equal(shown, "USD 19.99");
});

test("U004-02 after sign-out and sign-in as B, A's orders are fetched from the server again", async () => {
  const calls = [];
  let signIns = 0;
  const api = {
    post: async (path) => path === "/auth/sign-in"
      ? { user: { id: signIns++ ? "B" : "A" }, token: "t" } : {},
    get: async (path) => { calls.push(path); return [{ id: "a-order-1" }]; },
  };
  await session.signIn(api, "user@example.com", "pw");
  await session.loadOrders(api, "A");
  session.signOut(api);
  await session.signIn(api, "userb@example.com", "pw");
  await session.loadOrders(api, "A");
  assert.equal(calls.length, 2, "second loadOrders after sign-out must hit the server");
});

test("U004-03 isAdmin grants a level-10 user whose level is a string", () => {
  assert.equal(session.isAdmin({ role: "user", level: 10 }), true);
  assert.equal(session.isAdmin({ role: "user", level: "10" }), true);
});

test("U004-04 formatPrice shows 500 yen for 500 minor units of JPY", () => {
  const s = session.formatPrice(500, "en-US", "JPY");
  assert.equal(s, "¥500");
});

test("U004-05 signOut lets a failed server sign-out reject unhandled", async () => {
  let unhandled = null;
  const h = (e) => { unhandled = e; };
  process.on("unhandledRejection", h);
  const api = { post: async () => { throw new Error("503"); } };
  const ret = session.signOut(api);
  await new Promise((r) => setTimeout(r, 20));
  process.off("unhandledRejection", h);
  assert.equal(ret, undefined, "caller gets nothing to await");
  assert.equal(unhandled, null, "sign-out failure must not be an unhandled rejection");
});
