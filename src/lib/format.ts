export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/** Monthly payment for an amortized loan. */
export function monthlyPayment(principal: number, aprPercent: number, months: number) {
  const r = aprPercent / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}
