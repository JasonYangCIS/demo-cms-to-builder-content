import type { RegisteredComponent } from "@builder.io/sdk-react";
import { headingLevelInput, needsBuilderContext } from "../shared/inputs";
import { ProductGrid } from "./product-grid";

/**
 * The name is also looked up in lib/builder/shopify-data.ts, which pre-fetches
 * this block's products on the server. Keep the two in step.
 */
export const productGridBuilder: RegisteredComponent = {
  component: ProductGrid,
  name: "Product Grid",
  shouldReceiveBuilderProps: needsBuilderContext,
  inputs: [
    { name: "heading", type: "text", defaultValue: "Shop all" },
    { name: "query", type: "text", helperText: "Shopify search query. Leave empty for all products." },
    { name: "limit", type: "number", defaultValue: 8, min: 1, max: 24 },
    { name: "cardVariant", type: "text", enum: ["default", "hover-add-to-cart"], defaultValue: "default" },
    { name: "enableControls", type: "boolean", defaultValue: false, helperText: "Show search and sort controls." },
    headingLevelInput("h2"),
  ],
};
