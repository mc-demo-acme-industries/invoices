import assert from "node:assert/strict";
import { test } from "node:test";
import { discountOn, lineTotal, taxOn, totals } from "../src/invoice.js";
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

test("discountOn rounds half away from zero and refuses a percent outside 0 to 100", () => {
  assert.equal(discountOn(1000, 10), 100);
  assert.equal(discountOn(1003, 15), 150); // 150.45
  assert.equal(discountOn(1010, 15), 152); // 151.5
  assert.equal(discountOn(-1010, 15), -152);
  assert.equal(discountOn(1000, 0), 0);
  assert.equal(discountOn(1000, 100), 1000);
  for (const bad of [-1, 100.01, 101, NaN, "10"]) assert.throws(() => discountOn(1000, bad), /out of range/);
});

test("totals takes the discount off the subtotal before tax", () => {
  // subtotal 37999; 10% = 3799.9 -> 3800; taxable 34199; 15% = 5129.85 -> 5130
  assert.deepEqual(totals({ ...invoice, discountPercent: 10 }), {
    subtotal: 37999,
    discount: 3800,
    tax: 5130,
    total: 39329,
  });
});

test("totals is unchanged without a discount and a zero discount changes no amount", () => {
  assert.deepEqual(totals({ ...invoice, discountPercent: null }), totals(invoice));
  const zero = totals({ ...invoice, discountPercent: 0 });
  assert.equal(zero.total, totals(invoice).total);
});

test("totals refuses a discount outside 0 to 100", () => {
  assert.throws(() => totals({ ...invoice, discountPercent: 101 }), /discount percent out of range/);
  assert.throws(() => totals({ ...invoice, discountPercent: -5 }), /discount percent out of range/);
});

test("render shows a Discount line between Subtotal and Tax only when there is one", () => {
  const text = render({ ...invoice, discountPercent: 10 });
  const lines = text.split("\n");
  const at = (re) => lines.findIndex((l) => re.test(l));
  assert.match(text, /Discount \(10%\)\s+-\$38\.00$/m);
  assert.ok(at(/^Subtotal/) < at(/^Discount/) && at(/^Discount/) < at(/^Tax/));
  assert.match(text, /Total\s+\$393\.29$/);
  assert.doesNotMatch(render(invoice), /Discount/);
  assert.doesNotMatch(render({ ...invoice, discountPercent: 0 }), /Discount/);
});

test("render leaves the Discount line out when the discount amount rounds to zero", () => {
  const tiny = { ...invoice, lines: [{ description: "Sample", quantity: 1, unitPrice: "0.10" }], taxRate: 0 };
  const text = render({ ...tiny, discountPercent: 1 }); // 1% of 10 cents = 0.1 -> 0
  assert.doesNotMatch(text, /Discount/);
  assert.match(text, /Total\s+\$0\.10$/m);
});
