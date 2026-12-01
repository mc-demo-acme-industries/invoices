import { lineTotal, totals } from "./invoice.js";
import { formatMoney, toCents } from "./money.js";

const DESC = 30;
const QTY = 5;
const UNIT = 12;
const AMOUNT = 14;
const GAP = "  ";
const WIDTH = DESC + QTY + UNIT + AMOUNT + GAP.length * 3;

/** A plain-text invoice. */
export function render(invoice) {
  const currency = invoice.currency ?? "USD";
  const rule = "-".repeat(WIDTH);
  const row = (desc, qty, unit, amount) =>
    [desc.padEnd(DESC), qty.padStart(QTY), unit.padStart(UNIT), amount.padStart(AMOUNT)].join(GAP);
  const summary = (label, amount) => label.padEnd(WIDTH - AMOUNT) + amount.padStart(AMOUNT);

  const rows = invoice.lines.map((l) =>
    row(
      l.description,
      String(l.quantity),
      formatMoney(toCents(l.unitPrice), currency),
      formatMoney(lineTotal(l), currency),
    ),
  );
  const t = totals(invoice);
  return [
    "INVOICE",
    "",
    `Invoice:  ${invoice.number}`,
    `Customer: ${invoice.customer}`,
    "",
    rule,
    row("Description", "Qty", "Unit price", "Amount"),
    rule,
    ...rows,
    rule,
    summary("Subtotal", formatMoney(t.subtotal, currency)),
    summary(`Tax (${invoice.taxRate ?? 0}%)`, formatMoney(t.tax, currency)),
    rule,
    summary("Total", formatMoney(t.total, currency)),
    rule,
  ].join("\n");
}
