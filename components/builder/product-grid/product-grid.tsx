"use client";

import { DEFAULT_LIMIT } from "@/lib/shopify/query";
import { normalizeLimit } from "@/lib/builder/shopify-data";
import { ProductGridControls } from "./product-grid-controls";
import { ProductListing } from "@/components/builder/shared/product-listing";
import { useProductList } from "@/components/builder/shared/use-shopify-data";
import type { ProductGridProps } from "./product-grid.types";

/** Contentful `componentProductGrid`. Products come from the server pre-fetch. */
export function ProductGrid({
  heading,
  headingLevel = "h2",
  query = "",
  limit = DEFAULT_LIMIT,
  cardVariant,
  enableControls,
  builderContext,
}: ProductGridProps) {
  const lim = normalizeLimit(limit);
  const products = useProductList(builderContext, lim, query);
  if (!products) return null;

  if (enableControls) {
    return (
      <ProductGridControls
        // Reset the controls if the editor changes the grid's own settings.
        key={`${lim}|${query}`}
        initialProducts={products}
        limit={lim}
        baseQuery={query}
        variant={cardVariant}
        heading={heading}
        headingLevel={headingLevel}
      />
    );
  }
  return (
    <ProductListing
      products={products}
      variant={cardVariant}
      heading={heading}
      headingLevel={headingLevel}
    />
  );
}
