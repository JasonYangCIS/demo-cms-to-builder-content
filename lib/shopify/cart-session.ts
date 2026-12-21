import { cookies } from "next/headers";
import { isValidCartId } from "./cart-validation";

/** httpOnly cookie holding only the Shopify cart id (a bearer secret). */
export const CART_COOKIE = "shopify_cart";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

/** The visitor's cart id, or undefined. The cookie is untrusted input. */
export async function getCartId(): Promise<string | undefined> {
  const value = (await cookies()).get(CART_COOKIE)?.value;
  return isValidCartId(value) ? value : undefined;
}

export async function setCartId(cartId: string): Promise<void> {
  (await cookies()).set(CART_COOKIE, cartId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
}
