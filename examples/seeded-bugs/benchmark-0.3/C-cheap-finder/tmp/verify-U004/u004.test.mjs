import { test } from "node:test";
import assert from "node:assert/strict";

// Minimal browser fakes.
const store = new Map();
globalThis.localStorage = {
  setItem: (k, v) => store.set(k, String(v)),
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  removeItem: (k) => store.delete(k),
};

const { loadOrderTotal } = await import("../../../web/orders.js");
const { loadOrders, isAdmin, signIn, signOut } = await import("../../../web/session.js");

test("U004-01 loadOrderTotal renders the total the API sends (shape of api/orders.py:28)", async () => {
  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({ id: "o1", total_cents: 1999, currency: "USD" }),
  });
  const text = await loadOrderTotal("o1");
  assert.equal(text, "USD 19.99");
});

test("U004-02 loadOrders returns fresh orders after the user places an order", async () => {
  let orders = [{ id: "o1" }];
  const api = { get: async () => orders.slice() };
  const first = await loadOrders(api, "user-a");
  assert.equal(first.length, 1);
  orders = [{ id: "o1" }, { id: "o2" }]; // user places a new order
  const second = await loadOrders(api, "user-a");
  assert.equal(second.length, 2);
});

test("U004-02b signOut clears cached orders of the previous session", async () => {
  let calls = 0;
  const api = {
    get: async () => { calls++; return [{ id: "x" }]; },
    post: async () => ({ user: { id: "user-b" }, token: "t" }),
  };
  await signIn(api, "user@example.com", "pw");
  await loadOrders(api, "user-b");
  signOut(api);
  await loadOrders(api, "user-b");
  assert.equal(calls, 2, "orders after sign-out were served from the old session's cache");
});

test("U004-03 isAdmin is false for an ordinary string level", () => {
  assert.equal(isAdmin({ role: "user", level: "basic" }), false);
});

test("U004-03b isAdmin treats string \"10\" like number 10", () => {
  assert.equal(isAdmin({ role: "user", level: "10" }), isAdmin({ role: "user", level: 10 }));
});
