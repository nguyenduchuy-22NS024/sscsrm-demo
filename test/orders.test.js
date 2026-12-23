const assert = require("node:assert/strict");
const test = require("node:test");
const request = require("supertest");

process.env.LOG_LEVEL = "silent";
const app = require("../index");

test("lists sample orders chronologically", async () => {
  const { body } = await request(app)
    .get("/api/orders")
    .expect("Content-Type", /json/)
    .expect(200);
  assert.deepEqual(
    body.map((order) => order.id),
    ["PO-1041", "PO-1043", "PO-1042"],
  );
});

test("renders the purchase order table", async () => {
  const { text } = await request(app).get("/").expect(200);
  assert.match(text, /<h1>Purchase Orders<\/h1>/);
  assert.match(text, /21 Dec 2026/);
});

test("downloads the order data as CSV", async () => {
  const { text } = await request(app)
    .get("/api/orders.csv")
    .expect("Content-Type", /text\/csv/)
    .expect(200);
  assert.match(text, /^id,supplier,item,deliveryDate,status\n/);
  assert.match(text, /PO-1041,Central Coast Industrial/);
});
