"use client";

import { useActionState } from "react";
import { addToCart, type CartActionState } from "@/app/cart/actions";

const idle: CartActionState = { status: "idle" };

/** One-click add for a product with a single purchasable variant. */
export function QuickAdd({ variantId }: { variantId: string }) {
  const [state, formAction, pending] = useActionState(addToCart, idle);
  return (
    <form
      action={formAction}
      className="absolute inset-x-3 bottom-3 opacity-0 transition focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
    >
      <input type="hidden" name="variantId" value={variantId} />
      <input type="hidden" name="quantity" value="1" />
      <button
        type="submit"
        disabled={pending}
        className="w-full bg-cyan-2 py-2 text-center font-mono text-xs font-semibold uppercase tracking-widest text-void-0 hover:bg-cyan-3 disabled:opacity-70"
      >
        {pending ? "Adding…" : state.status === "success" ? "Added ✓" : "Add to cart"}
      </button>
      <p role="status" aria-live="polite" className="mt-1 bg-void-0/80 px-1 text-center text-xs text-danger empty:hidden">
        {state.status === "error" ? state.message : null}
      </p>
    </form>
  );
}
