// Money is held as an integer number of minor units (cents) to avoid floating-point drift.

const SYMBOLS = { USD: "$", NZD: "NZ$", EUR: "€" };

/** Parse "12.34" (or 12.34) into 1234 cents. */
export function toCents(amount) {
  const text = String(amount).trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(text)) throw new Error(`not an amount: ${amount}`);
  const [whole, frac = ""] = text.replace("-", "").split(".");
  const cents = Number(whole) * 100 + Number(frac.padEnd(2, "0"));
  return text.startsWith("-") ? -cents : cents;
}

/** Format cents for display, e.g. 123456 -> "$1,234.56". */
export function formatMoney(cents, currency = "USD") {
  const symbol = SYMBOLS[currency];
  if (!symbol) throw new Error(`unknown currency: ${currency}`);
  const whole = Math.floor(cents / 100);
  const frac = String(cents % 100).padStart(2, "0");
  return `${symbol}${whole.toLocaleString("en-US")}.${frac}`;
}
