import Image from "next/image";
import Link from "next/link";
import { QuickAdd } from "@/components/cart/QuickAdd";
import { formatMoney } from "@/lib/shopify/format";
import type { Product } from "@/lib/shopify/products";

/** Presentational product card shared by all product grids and ProductCard. */
export function ProductCardView({
  product,
  variant,
}: {
  product: Product;
  variant?: string;
}) {
  const price = formatMoney(product.price);
  const compareAt = formatMoney(product.compareAtPrice);
  // One-click add only when there is nothing to choose: a single, buyable variant.
  const only = product.variants.length === 1 ? product.variants[0] : undefined;
  const quickAddVariantId = only?.available ? only.id : undefined;
  return (
    <article className="group chamfer relative flex h-full flex-col border border-void-4 bg-void-2 transition hover:border-cyan-2/60">
      <Link href={product.url} className="flex flex-1 flex-col">
        <div className="relative aspect-square bg-void-3">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.imageAlt ?? product.title}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div
              className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-widest text-ink-3"
              aria-hidden
            >
              No image
            </div>
          )}
          {product.isMock && (
            <span className="absolute left-2 top-2 bg-violet-1 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-ink-0">
              Mock data
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 p-4">
          {product.productType && (
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-ink-2">
              {product.productType}
            </p>
          )}
          <h3 className="font-display text-sm font-semibold tracking-wide text-ink-0">
            {product.title}
          </h3>
          {price && (
            <p className="font-mono text-sm text-cyan-2">
              {price}
              {compareAt && (
                <>
                  {" "}
                  <s className="text-ink-3">
                    <span className="sr-only">Was </span>
                    {compareAt}
                  </s>
                </>
              )}
            </p>
          )}
          <p
            className={`font-mono text-xs uppercase ${
              product.available ? "text-success" : "text-danger"
            }`}
          >
            {product.available ? "In stock" : "Sold out"}
          </p>
        </div>
      </Link>
      {variant === "hover-add-to-cart" &&
        product.available &&
        (quickAddVariantId ? (
          <QuickAdd variantId={quickAddVariantId} />
        ) : (
          <Link
            href={product.url}
            className="absolute inset-x-3 bottom-3 bg-cyan-2 py-2 text-center font-mono text-xs font-semibold uppercase tracking-widest text-void-0 opacity-0 transition focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
          >
            View product
          </Link>
        ))}
    </article>
  );
}
