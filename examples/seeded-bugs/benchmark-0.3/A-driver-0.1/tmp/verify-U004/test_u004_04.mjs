// U004-04: formatPrice divides by 100 for every currency.
import assert from "node:assert/strict";

globalThis.localStorage = { setItem() {}, removeItem() {}, getItem() { return null; } };
const { formatPrice } = await import("../../../web/session.js");

const fmt = (locale, currency, major) =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(major);
const fails = [];
const want = (label, a, b) => {
  try {
    assert.equal(a, b);
  } catch (e) {
    fails.push(`${label}: ${e.message}`);
  }
};
want("USD (control)", formatPrice(1050, "en-US", "USD"), fmt("en-US", "USD", 10.5));
want("JPY 1500 minor units", formatPrice(1500, "ja-JP", "JPY"), fmt("ja-JP", "JPY", 1500));
want("KWD 1500 minor units", formatPrice(1500, "en-US", "KWD"), fmt("en-US", "KWD", 1.5));

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log("PASS");
