import { lineTotal, totals } from "./invoice.js";
import { formatMoney } from "./money.js";

/** A plain-text invoice. */
export function render(invoice) {
  const currency = invoice.currency ?? "USD";
  const rows = invoice.lines.map(
    (l) => `${l.description.padEnd(30)} ${String(l.quantity).padStart(4)} x ${l.unitPrice.padStart(8)}  ${formatMoney(lineTotal(l), currency).padStart(12)}`,
  );
  const t = totals(invoice);
  const discountRow =
    t.discount === undefined || invoice.discountPercent === 0
      ? []
      : [`${`Discount (${invoice.discountPercent}%)`.padEnd(49)}${`${t.discount < 0 ? "" : "-"}${formatMoney(Math.abs(t.discount), currency)}`.padStart(12)}`];
  return [
    `Invoice ${invoice.number} for ${invoice.customer}`,
    "",
    ...rows,
    "",
    `${"Subtotal".padEnd(49)}${formatMoney(t.subtotal, currency).padStart(12)}`,
    ...discountRow,
    `${`Tax (${invoice.taxRate ?? 0}%)`.padEnd(49)}${formatMoney(t.tax, currency).padStart(12)}`,
    `${"Total".padEnd(49)}${formatMoney(t.total, currency).padStart(12)}`,
  ].join("\n");
}
