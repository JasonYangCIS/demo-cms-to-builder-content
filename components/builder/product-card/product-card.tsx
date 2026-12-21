"use client";

import { ProductCardView } from "@/components/builder/shared/product-card-view";
import { useProductsByHandles } from "@/components/builder/shared/use-shopify-data";
import type { ProductCardProps } from "./product-card.types";

/** Contentful `componentProductCard`. One product by Shopify handle. */
export function ProductCard({ productHandle, builderContext }: ProductCardProps) {
  const handle = productHandle?.trim();
  const products = useProductsByHandles(builderContext, handle ? [handle] : []);
  const product = products?.[0];
  if (!product) return null;
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-xs">
        <ProductCardView product={product} />
      </div>
    </section>
  );
}
