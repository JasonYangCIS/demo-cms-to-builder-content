"use server";

import { addLine, CartError } from "@/lib/shopify/cart";
import { getCartId, setCartId } from "@/lib/shopify/cart-session";
import { isValidVariantId, parseQuantity } from "@/lib/shopify/cart-validation";
import { isShopifyConfigured } from "@/lib/shopify/client";

export interface CartActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

const fail = (message: string): CartActionState => ({ status: "error", message });

/** Messages shown to visitors. Internal errors are logged, never shown. */
function describe(error: unknown): string {
  if (error instanceof CartError) return error.message;
  console.error("[cart] failed:", (error as Error).message);
  return "Something went wrong. Please try again.";
}

/** Form action for the Product Grid / Product Card quick-add button. */
export async function addToCart(
  _previous: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  if (!isShopifyConfigured()) return fail("The cart is not available right now.");

  const variantId = formData.get("variantId");
  const quantity = parseQuantity(formData.get("quantity") ?? "1");
  if (!isValidVariantId(variantId) || quantity === null) {
    return fail("That item could not be added.");
  }

  try {
    const cart = await addLine(await getCartId(), variantId, quantity);
    await setCartId(cart.id);
  } catch (error) {
    return fail(describe(error));
  }
  return { status: "success", message: "Added to your cart." };
}
