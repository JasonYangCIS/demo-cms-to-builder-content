/**
 * Validation for untrusted cart input (form fields and the cart cookie).
 * Anything that fails is rejected before it reaches Shopify.
 */
export const MAX_QUANTITY = 99;

const VARIANT_ID = /^gid:\/\/shopify\/ProductVariant\/\d+$/;
const CART_ID = /^gid:\/\/shopify\/Cart\/[\w-]+(\?key=[\w-]+)?$/;
const LINE_ID = /^gid:\/\/shopify\/CartLine\/[\w-]+(\?cart=[\w-]+)?$/;

export const isValidVariantId = (v: unknown): v is string =>
  typeof v === "string" && VARIANT_ID.test(v);

export const isValidCartId = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 200 && CART_ID.test(v);

export const isValidLineId = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 200 && LINE_ID.test(v);

/** Whole number in [min, MAX_QUANTITY], or null. */
export function parseQuantity(raw: unknown, min = 1): number | null {
  if (typeof raw !== "string" || !/^\d{1,3}$/.test(raw.trim())) return null;
  const n = Number.parseInt(raw, 10);
  return n >= min && n <= MAX_QUANTITY ? n : null;
}
