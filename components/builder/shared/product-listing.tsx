import type { Product } from "@/lib/shopify/products";
import { ProductCardView } from "@/components/builder/shared/product-card-view";

/** A heading plus a responsive grid of product cards. */
export function ProductListing({
  products,
  variant,
  heading,
  headingLevel = "h2",
}: {
  products: Product[];
  variant?: string;
  heading?: string;
  headingLevel?: "h1" | "h2";
}) {
  if (products.length === 0) return null;
  const Heading = headingLevel;
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        {heading && (
          <Heading className="mb-6 font-display text-3xl font-bold tracking-wide text-ink-0">
            {heading}
          </Heading>
        )}
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.handle}>
              <ProductCardView product={product} variant={variant} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
