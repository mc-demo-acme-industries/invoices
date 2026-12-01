import assert from "node:assert/strict";
import { test } from "node:test";
import { lineTotal, taxOn, totals } from "../src/invoice.js";
import { render } from "../src/render.js";

const invoice = {
  number: "INV-001",
  customer: "Acme Ltd",
  taxRate: 15,
  lines: [
    { description: "Design work", quantity: 3, unitPrice: "120.00" },
    { description: "Hosting", quantity: 1, unitPrice: "19.99" },
  ],
};

test("lineTotal multiplies quantity by unit price in cents", () => {
  assert.equal(lineTotal({ description: "x", quantity: 3, unitPrice: "1.10" }), 330);
  assert.throws(() => lineTotal({ description: "x", quantity: 0, unitPrice: "1" }), /non-zero/);
  assert.throws(() => lineTotal({ description: "x", quantity: 1.5, unitPrice: "1" }), /whole number/);
});

test("taxOn rounds half away from zero", () => {
  assert.equal(taxOn(1000, 15), 150);
  assert.equal(taxOn(1003, 15), 150); // 150.45
  assert.equal(taxOn(1010, 15), 152); // 151.5
  assert.throws(() => taxOn(100, 101), /out of range/);
});

test("totals adds the lines and the tax", () => {
  assert.deepEqual(totals(invoice), { subtotal: 37999, tax: 5700, total: 43699 });
});

test("render lays the invoice out as a titled, aligned table", () => {
  const lines = render(invoice).split("\n");
  assert.equal(lines[0], "INVOICE");
  assert.equal(lines[2], "Invoice:  INV-001");
  assert.equal(lines[3], "Customer: Acme Ltd");
  assert.equal(lines[4], "");
  const rule = lines[5];
  assert.match(rule, /^-+$/);
  assert.match(lines[6], /^Description\s+Qty\s+Unit price\s+Amount$/);
  assert.equal(lines[7], rule);
  assert.match(lines[8], /^Design work\s+3\s+\$120\.00\s+\$360\.00$/);
  assert.match(lines[9], /^Hosting\s+1\s+\$19\.99\s+\$19\.99$/);
  assert.equal(lines[10], rule);
  assert.match(lines[11], /^Subtotal\s+\$379\.99$/);
  assert.match(lines[12], /^Tax \(15%\)\s+\$57\.00$/);
  assert.equal(lines[13], rule);
  assert.match(lines[14], /^Total\s+\$436\.99$/);
  assert.equal(lines[15], rule);
  // every table row and total is as wide as the rules, so the columns line up
  for (const i of [6, 8, 9, 11, 12, 14]) assert.equal(lines[i].length, rule.length);
});

test("render shows a refund line with a leading minus", () => {
  const text = render({
    ...invoice,
    lines: [{ description: "Refund", quantity: -1, unitPrice: "19.99" }],
  });
  assert.match(text, /Refund\s+-1\s+\$19\.99\s+-\$19\.99/);
  assert.doesNotMatch(text, /\$-/);
});
