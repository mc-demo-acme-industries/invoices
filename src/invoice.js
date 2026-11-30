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

/** Subtotal, tax and total for an invoice { lines, taxRate }. */
export function totals(invoice) {
  const subtotal = invoice.lines.reduce((sum, line) => sum + lineTotal(line), 0);
  const tax = taxOn(subtotal, invoice.taxRate ?? 0);
  return { subtotal, tax, total: subtotal + tax };
}
