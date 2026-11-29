// U004-02: orders cache survives signOut / user switch and is served without a server request.
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  setItem: (k, v) => store.set(k, v),
  removeItem: (k) => store.delete(k),
  getItem: (k) => (store.has(k) ? store.get(k) : null),
};
const { signIn, signOut, loadOrders } = await import("../../../web/session.js");

let who = null;
const gets = [];
const api = {
  async post(path, body) {
    if (path === "/auth/sign-in") {
      who = body.email;
      return { user: { id: body.email }, token: "t-" + body.email };
    }
    if (path === "/auth/sign-out") {
      who = null;
      return {};
    }
  },
  async get(path) {
    gets.push(path);
    const owner = path.split("/")[2];
    if (owner !== who) throw new Error("403 forbidden");
    return [{ id: "order-of-" + owner }];
  },
};

await signIn(api, "a@example.com", "pw");
await loadOrders(api, "a@example.com");
signOut(api);
await signIn(api, "b@example.com", "pw");

let leaked = null;
let err = null;
try {
  leaked = await loadOrders(api, "a@example.com");
} catch (e) {
  err = e;
}
assert.equal(
  gets.length,
  2,
  `B's request for A's orders never reached the server; served from memory: ${JSON.stringify(leaked)}`,
);
assert.ok(err, "server should have refused B");
console.log("PASS");
