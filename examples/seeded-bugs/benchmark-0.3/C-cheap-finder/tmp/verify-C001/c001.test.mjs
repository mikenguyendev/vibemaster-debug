// Contract test: real server handler output fed into the real client function.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(root)})
from api import orders
from shop.cart import Cart, Item
orders.ORDERS["o1"] = {"cart": Cart(items=[Item("A", 12345)]), "region": "OR", "currency": "USD"}
body, status = orders.ROUTES[("GET", "/api/orders/<order_id>")]("o1")
print(json.dumps({"status": status, "body": body}))
`;
const { status, body } = JSON.parse(execFileSync("python3", ["-I", "-c", py], { encoding: "utf8" }));

test("server returns 200 for an existing order", () => {
  assert.equal(status, 200);
});

test("client renders the total the server sends", async () => {
  globalThis.fetch = async () => ({ ok: true, status, json: async () => body });
  const { loadOrderTotal } = await import(pathToFileURL(path.join(root, "web/orders.js")).href);
  // OR has 0% tax, so 12345 cents -> USD 123.45
  assert.equal(await loadOrderTotal("o1"), "USD 123.45");
});
