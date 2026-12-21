import { storefront } from "./client";

/**
 * Shopify Storefront Cart API. Carts are per visitor, so nothing here is
 * cached. Cart ids are bearer secrets: never log them.
 */

export interface CartMoney {
  amount: string;
  currencyCode: string;
}

export interface CartLine {
  id: string;
  quantity: number;
  total: CartMoney;
  unitPrice: CartMoney;
  variantId: string;
  variantTitle: string;
  options: { name: string; value: string }[];
  productHandle: string;
  productTitle: string;
  image?: { url: string; alt?: string; width?: number; height?: number };
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  subtotal: CartMoney;
  total: CartMoney;
  lines: CartLine[];
}

/** A cart operation Shopify rejected (e.g. out of stock). Message is safe to show. */
export class CartError extends Error {}

// ---- GraphQL ----------------------------------------------------------------

export const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
  }
  lines(first: 100) {
    nodes {
      id
      quantity
      cost { totalAmount { amount currencyCode } }
      merchandise {
        ... on ProductVariant {
          id
          title
          selectedOptions { name value }
          price { amount currencyCode }
          image { url altText width height }
          product { handle title }
        }
      }
    }
  }
`;

const USER_ERRORS = "userErrors { field message code }";

export const CART_QUERY = `query Cart($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`;
export const CART_CREATE = `mutation CartCreate($lines: [CartLineInput!]!) {
  cartCreate(input: { lines: $lines }) { cart { ${CART_FIELDS} } ${USER_ERRORS} } }`;
export const CART_LINES_ADD = `mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } ${USER_ERRORS} } }`;
export const CART_LINES_UPDATE = `mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
  cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } ${USER_ERRORS} } }`;
export const CART_LINES_REMOVE = `mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
  cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${CART_FIELDS} } ${USER_ERRORS} } }`;

// ---- mapping ----------------------------------------------------------------

interface CartNode {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: CartMoney; totalAmount: CartMoney };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      cost: { totalAmount: CartMoney };
      merchandise: {
        id: string;
        title: string;
        selectedOptions: { name: string; value: string }[];
        price: CartMoney;
        image: { url: string; altText: string | null; width: number | null; height: number | null } | null;
        product: { handle: string; title: string };
      } | null;
    }[];
  };
}

/** Storefront cart node -> Cart. Lines whose variant was deleted are dropped. */
export function mapCart(node: CartNode): Cart {
  return {
    id: node.id,
    checkoutUrl: node.checkoutUrl,
    totalQuantity: node.totalQuantity,
    subtotal: node.cost.subtotalAmount,
    total: node.cost.totalAmount,
    lines: node.lines.nodes.flatMap((line) => {
      const m = line.merchandise;
      if (!m) return [];
      return [
        {
          id: line.id,
          quantity: line.quantity,
          total: line.cost.totalAmount,
          unitPrice: m.price,
          variantId: m.id,
          variantTitle: m.title,
          options: m.selectedOptions,
          productHandle: m.product.handle,
          productTitle: m.product.title,
          image: m.image
            ? {
                url: m.image.url,
                alt: m.image.altText ?? undefined,
                width: m.image.width ?? undefined,
                height: m.image.height ?? undefined,
              }
            : undefined,
        },
      ];
    }),
  };
}

// ---- operations -------------------------------------------------------------

interface MutationResult {
  cart: CartNode | null;
  userErrors: { message: string }[];
}

function unwrap(result: MutationResult | null | undefined): Cart {
  if (result?.userErrors?.length) throw new CartError(result.userErrors[0].message);
  if (!result?.cart) throw new CartError("The cart could not be updated.");
  return mapCart(result.cart);
}

/** Current cart, or null if it does not exist or has expired. */
export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await storefront<{ cart: CartNode | null }>(CART_QUERY, { id: cartId });
  return data.cart ? mapCart(data.cart) : null;
}

export async function createCart(variantId: string, quantity: number): Promise<Cart> {
  const data = await storefront<{ cartCreate: MutationResult }>(CART_CREATE, {
    lines: [{ merchandiseId: variantId, quantity }],
  });
  return unwrap(data.cartCreate);
}

/**
 * Add a line. With no cart, or a stale one (expired/unknown), a new cart is
 * created.
 */
export async function addLine(
  cartId: string | undefined,
  variantId: string,
  quantity: number,
): Promise<Cart> {
  if (!cartId) return createCart(variantId, quantity);
  try {
    const data = await storefront<{ cartLinesAdd: MutationResult }>(CART_LINES_ADD, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    });
    return unwrap(data.cartLinesAdd);
  } catch {
    // Cart expired or unknown: start a fresh one. Any other failure (e.g. out
    // of stock) fails the same way on create and surfaces from there.
    return createCart(variantId, quantity);
  }
}

export async function updateLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<Cart> {
  const data = await storefront<{ cartLinesUpdate: MutationResult }>(CART_LINES_UPDATE, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });
  return unwrap(data.cartLinesUpdate);
}

export async function removeLine(cartId: string, lineId: string): Promise<Cart> {
  const data = await storefront<{ cartLinesRemove: MutationResult }>(CART_LINES_REMOVE, {
    cartId,
    lineIds: [lineId],
  });
  return unwrap(data.cartLinesRemove);
}
