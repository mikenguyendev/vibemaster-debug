import { test } from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  setItem: (k, v) => store.set(k, String(v)),
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  removeItem: (k) => store.delete(k),
};

const S = await import("../../../web/session.js");

function fakeApi(ordersByUser) {
  const calls = [];
  return {
    calls,
    post: async (path, body) => {
      calls.push(["POST", path]);
      if (path === "/auth/sign-in") return { user: { id: body.email }, token: "tok-" + body.email };
      return {};
    },
    get: async (path) => {
      calls.push(["GET", path]);
      const id = path.split("/")[2];
      return ordersByUser[id];
    },
  };
}

test("U002-01: signOut clears cached orders; next load after sign-out hits the server", async () => {
  const orders = { "a@example.com": ["A-order-1"] };
  const api = fakeApi(orders);
  await S.signIn(api, "a@example.com", "pw");
  await S.loadOrders(api, "a@example.com");
  S.signOut(api);
  await S.signIn(api, "b@example.com", "pw");
  orders["a@example.com"] = ["A-order-1", "A-order-2"];
  const before = api.calls.filter((c) => c[0] === "GET").length;
  const got = await S.loadOrders(api, "a@example.com");
  const after = api.calls.filter((c) => c[0] === "GET").length;
  assert.equal(after, before + 1, "expected a server round trip after sign-out, got cached data");
  assert.deepEqual(got, ["A-order-1", "A-order-2"]);
});

test("U002-02: isAdmin treats string level '10' as above 5", () => {
  assert.equal(S.isAdmin({ role: "user", level: "10" }), true);
});

test("U002-04: formatPrice for JPY minor units", () => {
  // 1500 yen in minor units (JPY has 0 decimals)
  assert.equal(S.formatPrice(1500, "en-US", "JPY"), "¥1,500");
});
