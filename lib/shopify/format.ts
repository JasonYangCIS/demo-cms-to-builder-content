import type { Money } from "./products";

/** "$949.95". Falls back to "949.95 XYZ" for an unknown currency code. */
export function formatMoney(money?: Money): string | undefined {
  if (!money) return undefined;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: money.currencyCode,
    }).format(Number(money.amount));
  } catch {
    return `${money.amount} ${money.currencyCode}`;
  }
}
