// C001-01: the client must render the total the server actually sends.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const { loadOrderTotal } = await import(path.join(root, "web/orders.js"));

// Produce the real response body from the server handler (in-process, no network).
function serverBody() {
  const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(root)})
from api import orders
from shop.cart import Cart, Item
orders.ORDERS["o1"] = {"cart": Cart(items=[Item("SKU-A", 1999)]), "region": "OR", "currency": "USD"}
body, status = orders.get_order("o1")
print(json.dumps({"status": status, "body": body}))
`;
  return JSON.parse(execFileSync("python3", ["-c", py], { encoding: "utf8" }));
}

test("order page renders the server's total for an existing order", async () => {
  const { status, body } = serverBody();
  assert.equal(status, 200);
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => body });
  // OR has 0% tax, so one $19.99 item must show as USD 19.99.
  assert.equal(await loadOrderTotal("o1"), "USD 19.99");
});
