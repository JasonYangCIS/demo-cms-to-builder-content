"use client";

import Link from "next/link";
import { formatMoney } from "@/lib/shopify/format";
import { SafeImage } from "@/components/builder/shared/safe-image";
import { useProductsByHandles } from "@/components/builder/shared/use-shopify-data";
import type { CompareCardsProps } from "./compare-cards.types";

/**
 * Contentful `CompareCards`. One card per item: its image and label from the
 * content, with the live name, price and stock from Shopify when the product
 * exists.
 */
export function CompareCards({ items = [], builderContext }: CompareCardsProps) {
  const rows = items.filter((i) => i.productHandle?.trim());
  const products = useProductsByHandles(
    builderContext,
    rows.map((i) => i.productHandle!.trim()),
  );
  if (rows.length === 0 || !products) return null;
  const byHandle = new Map(products.map((p) => [p.handle, p]));

  return (
    <section className="px-4 py-12">
      <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((item) => {
          const handle = item.productHandle!.trim();
          const product = byHandle.get(handle);
          const imageUrl = item.image || product?.imageUrl;
          const title = item.label || product?.title || handle;
          const price = formatMoney(product?.price);
          return (
            <li key={handle}>
              <article className="chamfer flex h-full flex-col border border-void-4 bg-void-2">
                {imageUrl && (
                  <div className="relative aspect-square w-full">
                    <SafeImage
                      src={imageUrl}
                      alt={product?.imageAlt ?? title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <h3 className="font-display text-sm font-semibold tracking-wide text-ink-0">
                    {product ? (
                      <Link href={product.url} className="hover:text-cyan-3">
                        {title}
                      </Link>
                    ) : (
                      title
                    )}
                  </h3>
                  {price && <p className="font-mono text-sm text-cyan-2">{price}</p>}
                  {product && (
                    <p
                      className={`font-mono text-xs uppercase ${product.available ? "text-success" : "text-danger"}`}
                    >
                      {product.available ? "In stock" : "Sold out"}
                    </p>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
