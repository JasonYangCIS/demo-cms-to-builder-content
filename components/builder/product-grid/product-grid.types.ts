import type { BuilderContextInterface } from "@builder.io/sdk-react";
import type { Product } from "@/lib/shopify/products";

export interface ProductGridProps {
  heading?: string;
  headingLevel?: "h1" | "h2";
  /** Shopify Storefront search query. Empty means all products. */
  query?: string;
  limit?: number;
  cardVariant?: "default" | "hover-add-to-cart";
  enableControls?: boolean;
  builderContext?: BuilderContextInterface;
}

export type ProductGridStatus = "idle" | "loading" | "error";

export interface ProductGridControlsProps {
  initialProducts: Product[];
  limit: number;
  /** The block's own query; user input is added to it. */
  baseQuery?: string;
  variant?: string;
  heading?: string;
  headingLevel?: "h1" | "h2";
}
