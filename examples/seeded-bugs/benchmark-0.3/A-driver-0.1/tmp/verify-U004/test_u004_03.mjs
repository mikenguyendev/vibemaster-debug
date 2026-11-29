// U004-03: isAdmin compares level with the string "5".
import assert from "node:assert/strict";

globalThis.localStorage = { setItem() {}, removeItem() {}, getItem() { return null; } };
const { isAdmin } = await import("../../../web/session.js");

const fails = [];
const check = (label, fn) => {
  try {
    fn();
  } catch (e) {
    fails.push(`${label}: ${e.message}`);
  }
};
check('level "10"', () => assert.equal(isAdmin({ role: "user", level: "10" }), true));
check('level "6" (control)', () => assert.equal(isAdmin({ role: "user", level: "6" }), true));
check("level 10 number (control)", () => assert.equal(isAdmin({ role: "user", level: 10 }), true));
check("null user", () => assert.equal(isAdmin(null), false));

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log("PASS");
