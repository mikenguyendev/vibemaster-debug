// U004-05: signOut does not await or handle the sign-out request.
import assert from "node:assert/strict";

globalThis.localStorage = { setItem() {}, removeItem() {}, getItem() { return null; } };
const { signOut } = await import("../../../web/session.js");

const unhandled = [];
process.on("unhandledRejection", (r) => unhandled.push(String(r)));
const api = { post: async () => { throw new Error("network down"); } };

let threw = false;
try {
  await signOut(api);
} catch {
  threw = true;
}
await new Promise((r) => setTimeout(r, 20));
assert.deepEqual(unhandled, [], `unhandled rejection: ${unhandled}`);
assert.ok(threw, "caller was never told the server sign-out failed");
console.log("PASS");
