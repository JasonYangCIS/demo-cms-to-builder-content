"use client";

import { handlesOf } from "@/lib/builder/shopify-data";
import { ProductListing } from "@/components/builder/shared/product-listing";
import { useProductsByHandles } from "@/components/builder/shared/use-shopify-data";
import type { ProductGridSelectedProps } from "./product-grid-selected.types";

/** Contentful `ProductGridSelected`. Products picked by handle, in that order. */
export function ProductGridSelected({
  heading,
  headingLevel = "h2",
  handles,
  builderContext,
}: ProductGridSelectedProps) {
  const products = useProductsByHandles(builderContext, handlesOf(handles));
  if (!products) return null;
  return <ProductListing products={products} heading={heading} headingLevel={headingLevel} />;
}
