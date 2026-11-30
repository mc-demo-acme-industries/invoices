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

/** Format cents for display, e.g. 123456 -> "$1,234.56"; negative amounts lead with the sign, e.g. -1999 -> "-$19.99". */
export function formatMoney(cents, currency = "USD") {
  const symbol = SYMBOLS[currency];
  if (!symbol) throw new Error(`unknown currency: ${currency}`);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, "0");
  return `${sign}${symbol}${whole.toLocaleString("en-US")}.${frac}`;
}
