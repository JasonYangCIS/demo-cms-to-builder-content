import { getCart, type Cart } from "@/lib/shopify/cart";
import { getCartId } from "@/lib/shopify/cart-session";
import { isShopifyConfigured } from "@/lib/shopify/client";
import { formatMoney } from "@/lib/shopify/format";
import { isSafeHref } from "@/lib/links";

const buttonClass =
  "relative inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-1 hover:text-cyan-2 focus-visible:text-cyan-2";

function CartIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="20" r="1.2" />
      <circle cx="17" cy="20" r="1.2" />
    </svg>
  );
}

/** Shown while the cart loads (the cart is per visitor, so it is not cached). */
export function HeaderCartFallback() {
  return (
    <span className={buttonClass} aria-label="Cart">
      <CartIcon />
    </span>
  );
}

function Tooltip({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="tooltip"
      id="header-cart-tooltip"
      className="invisible absolute right-0 top-full z-40 mt-3 w-72 border border-void-4 bg-void-2 p-4 text-left font-sans text-sm normal-case tracking-normal text-ink-1 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
    >
      {children}
    </div>
  );
}

function Lines({ cart }: { cart: Cart }) {
  const checkout = isSafeHref(cart.checkoutUrl) ? cart.checkoutUrl : undefined;
  return (
    <>
      <ul className="max-h-60 space-y-3 overflow-y-auto">
        {cart.lines.map((line) => (
          <li key={line.id} className="flex justify-between gap-3">
            <span>
              <span className="block text-ink-0">{line.productTitle}</span>
              {line.variantTitle && line.variantTitle !== "Default Title" && (
                <span className="block text-xs text-ink-2">{line.variantTitle}</span>
              )}
              <span className="block text-xs text-ink-2">Qty {line.quantity}</span>
            </span>
            <span className="shrink-0 text-ink-0">{formatMoney(line.total)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between border-t border-void-4 pt-3 text-ink-0">
        <span>Subtotal</span>
        <span>{formatMoney(cart.subtotal)}</span>
      </p>
      {checkout && (
        <a
          href={checkout}
          className="mt-3 block bg-cyan-2 py-2 text-center font-mono text-xs font-semibold uppercase tracking-widest text-void-0 hover:bg-cyan-3"
        >
          Checkout
        </a>
      )}
    </>
  );
}

/**
 * Cart summary for the header: an item count, and a tooltip (on hover or
 * keyboard focus; a tap on touch screens) with the lines, subtotal and a
 * checkout link. Reads the visitor's cart from the cart cookie.
 */
export async function HeaderCart() {
  let cart: Cart | null = null;
  const configured = isShopifyConfigured();
  if (configured) {
    const cartId = await getCartId();
    if (cartId) {
      try {
        cart = await getCart(cartId);
      } catch (error) {
        console.error("[cart] header lookup failed:", (error as Error).message);
      }
    }
  }
  const count = cart?.totalQuantity ?? 0;

  return (
    <div className="group relative">
      <button
        type="button"
        className={buttonClass}
        aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
        aria-describedby="header-cart-tooltip"
      >
        <CartIcon />
        <span className="min-w-5 bg-void-3 px-1.5 py-0.5 text-center text-ink-0">{count}</span>
      </button>
      <Tooltip>
        {!configured ? (
          <p>The cart is not available right now.</p>
        ) : cart && cart.lines.length > 0 ? (
          <Lines cart={cart} />
        ) : (
          <p>Your cart is empty.</p>
        )}
      </Tooltip>
    </div>
  );
}
