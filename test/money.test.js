import assert from "node:assert/strict";
import { test } from "node:test";
import { formatMoney, toCents } from "../src/money.js";

test("toCents parses whole and decimal amounts", () => {
  assert.equal(toCents("12"), 1200);
  assert.equal(toCents("12.3"), 1230);
  assert.equal(toCents("12.34"), 1234);
  assert.equal(toCents(0.5), 50);
  assert.equal(toCents("-4.20"), -420);
});

test("toCents refuses what is not an amount", () => {
  for (const bad of ["", "abc", "1.234", "1,000", "$5"]) assert.throws(() => toCents(bad));
});

test("formatMoney formats with a symbol and thousands separators", () => {
  assert.equal(formatMoney(0), "$0.00");
  assert.equal(formatMoney(5), "$0.05");
  assert.equal(formatMoney(123456), "$1,234.56");
  assert.equal(formatMoney(100000000, "NZD"), "NZ$1,000,000.00");
  assert.equal(formatMoney(999, "EUR"), "€9.99");
});

test("formatMoney refuses an unknown currency", () => {
  assert.throws(() => formatMoney(100, "XYZ"), /unknown currency/);
});

test("formatMoney puts the minus sign before the symbol for negative amounts", () => {
  assert.equal(formatMoney(-1999), "-$19.99");
  assert.equal(formatMoney(-5), "-$0.05");
  assert.equal(formatMoney(-100), "-$1.00");
  assert.equal(formatMoney(-123456, "NZD"), "-NZ$1,234.56");
  assert.equal(formatMoney(-999, "EUR"), "-€9.99");
});
