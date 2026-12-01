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

test("render prints the lines and totals", () => {
  const text = render(invoice);
  assert.match(text, /^Invoice INV-001 for Acme Ltd/);
  assert.match(text, /Design work\s+3 x\s+120\.00\s+\$360\.00/);
  assert.match(text, /Total\s+\$436\.99$/);
});

test("render prints a refund line with the sign before the symbol", () => {
  const text = render({
    number: "INV-002",
    customer: "Acme Ltd",
    taxRate: 15,
    lines: [
      { description: "Design work", quantity: 2, unitPrice: "120.00" },
      { description: "Refund: duplicate hosting", quantity: -1, unitPrice: "19.99" },
    ],
  });
  assert.match(text, /Refund: duplicate hosting\s+-1 x\s+19\.99\s+-\$19\.99\n/);
  assert.doesNotMatch(text, /\$-/);
});

test("render prints a negative total with the sign before the symbol", () => {
  const text = render({
    number: "INV-003",
    customer: "Acme Ltd",
    taxRate: 15,
    lines: [{ description: "Refund", quantity: -1, unitPrice: "100.00" }],
  });
  assert.match(text, /Subtotal\s+-\$100\.00\n/);
  assert.match(text, /Tax \(15%\)\s+-\$15\.00\n/);
  assert.match(text, /Total\s+-\$115\.00$/);
});
