import { toCents } from "./money.js";

/**
 * An invoice line: { description, quantity, unitPrice } with unitPrice as a decimal string.
 * A refund line has a negative quantity.
 */
export function lineTotal(line) {
  if (!Number.isInteger(line.quantity) || line.quantity === 0) {
    throw new Error(`quantity must be a non-zero whole number: ${line.description}`);
  }
  return line.quantity * toCents(line.unitPrice);
}

/** Tax on an amount in cents at a percentage rate, rounded half away from zero. */
export function taxOn(cents, ratePercent) {
  if (ratePercent < 0 || ratePercent > 100) throw new Error(`tax rate out of range: ${ratePercent}`);
  const raw = (cents * ratePercent) / 100;
  return Math.sign(raw) * Math.round(Math.abs(raw));
}

/** Discount on an amount in cents at a percentage, rounded half away from zero. */
export function discountOn(cents, percent) {
  if (typeof percent !== "number" || !Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new Error(`discount percent out of range (0 to 100): ${percent}`);
  }
  const raw = (cents * percent) / 100;
  return Math.sign(raw) * Math.round(Math.abs(raw));
}

/**
 * Subtotal, tax and total for an invoice { lines, taxRate, discountPercent }.
 * A discountPercent comes off the subtotal before tax and adds a `discount` to the result;
 * without one the result is unchanged.
 */
export function totals(invoice) {
  const subtotal = invoice.lines.reduce((sum, line) => sum + lineTotal(line), 0);
  if (invoice.discountPercent == null) {
    const tax = taxOn(subtotal, invoice.taxRate ?? 0);
    return { subtotal, tax, total: subtotal + tax };
  }
  const discount = discountOn(subtotal, invoice.discountPercent);
  const tax = taxOn(subtotal - discount, invoice.taxRate ?? 0);
  return { subtotal, discount, tax, total: subtotal - discount + tax };
}
