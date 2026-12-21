import { cacheLife, cacheTag } from "next/cache";
import { isShopifyConfigured, storefront } from "./client";
import { DEFAULT_SORT, sortInMemory, sortToStorefront, type SortValue } from "./query";

export { isShopifyConfigured };

/**
 * Product data for ProductGrid / ProductCard / collection and product pages.
 *
 * Uses the Shopify Storefront API when SHOPIFY_STORE_DOMAIN and
 * SHOPIFY_STOREFRONT_API_TOKEN are set; otherwise returns clearly labelled
 * mock products (`isMock: true`). Credentials are never hard-coded or logged.
 */

export interface Money {
  amount: string;
  currencyCode: string;
}

export interface ProductImage {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductVariant {
  /** Shopify global id, e.g. "gid://shopify/ProductVariant/123". */
  id: string;
  title: string;
  available: boolean;
  selectedOptions: { name: string; value: string }[];
  price: Money;
  compareAtPrice?: Money;
}

export interface Product {
  handle: string;
  title: string;
  url: string;
  /** Shopify product type, e.g. "snowboard". */
  productType?: string;
  description?: string;
  /** Primary image (also first of `images`). */
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  images: ProductImage[];
  /** Selectable option groups. The default "Title" option is omitted. */
  options: ProductOption[];
  /**
   * Purchasable variants. Product pages load all of them; list queries load
   * at most two (enough to tell whether a card can offer a quick add).
   */
  variants: ProductVariant[];
  price?: Money;
  /** Only set when there is a sale (compare-at price above zero). */
  compareAtPrice?: Money;
  available: boolean;
  isMock: boolean;
}

export const SHOPIFY_TAG = "shopify";

// ---- mock data --------------------------------------------------------------

const MOCK_TITLES: Array<[string, string, string]> = [
  ["the-complete-snowboard", "The Complete Snowboard", "699.95"],
  [
    "the-inventory-not-tracked-snowboard",
    "The Inventory Not Tracked Snowboard",
    "949.95",
  ],
  ["mock-void-serpent", "Void Serpent (mock)", "799.00"],
  ["mock-orbital-glide", "Orbital Glide (mock)", "649.00"],
  ["mock-signal-fiction", "Signal Fiction (mock)", "729.00"],
  ["mock-zero-g-carver", "Zero-G Carver (mock)", "859.00"],
  ["mock-nebula-park", "Nebula Park (mock)", "589.00"],
  ["mock-xeno-freeride", "Xeno Freeride (mock)", "899.00"],
];

export const MOCK_PRODUCTS: Product[] = MOCK_TITLES.map(
  ([handle, title, amount]) => ({
    handle,
    title,
    url: `/products/${handle}`,
    productType: "snowboard",
    images: [],
    options: [],
    variants: [],
    price: { amount, currencyCode: "USD" },
    available: true,
    isMock: true,
  }),
);

// ---- Storefront API ---------------------------------------------------------

const variantFields = (first: number) => `
  variants(first: ${first}) { nodes {
    id title availableForSale
    selectedOptions { name value }
    price { amount currencyCode }
    compareAtPrice { amount currencyCode }
  } }`;

const BASE_FIELDS = `
  handle
  title
  productType
  description
  availableForSale
  options { name values }
  featuredImage { url altText width height }
  images(first: 6) { nodes { url altText width height } }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { minVariantPrice { amount currencyCode } }
`;

/** Lists: two variants is enough to know whether a quick add is possible. */
const LIST_FIELDS = BASE_FIELDS + variantFields(2);
/** Detail pages: every variant, for the option picker. */
const DETAIL_FIELDS = BASE_FIELDS + variantFields(100);

interface ShopifyImageNode {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface ShopifyProductNode {
  handle: string;
  title: string;
  productType: string | null;
  description: string | null;
  availableForSale: boolean;
  options: { name: string; values: string[] }[];
  featuredImage: ShopifyImageNode | null;
  images: { nodes: ShopifyImageNode[] };
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { minVariantPrice: Money };
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      selectedOptions: { name: string; value: string }[];
      price: Money;
      compareAtPrice: Money | null;
    }[];
  };
}

const mapImage = (i: ShopifyImageNode): ProductImage => ({
  url: i.url,
  alt: i.altText ?? undefined,
  width: i.width ?? undefined,
  height: i.height ?? undefined,
});

/** Storefront node -> Product. Exported for tests. */
export function mapNode(n: ShopifyProductNode): Product {
  const images = n.images.nodes.map(mapImage);
  const primary = n.featuredImage ? mapImage(n.featuredImage) : images[0];
  const compareAt = n.compareAtPriceRange.minVariantPrice;

  return {
    handle: n.handle,
    title: n.title,
    url: `/products/${n.handle}`,
    productType: n.productType || undefined,
    description: n.description || undefined,
    imageUrl: primary?.url,
    imageAlt: primary?.alt,
    imageWidth: primary?.width,
    imageHeight: primary?.height,
    images: images.length > 0 ? images : primary ? [primary] : [],
    // Single-variant products report a default option named "Title".
    options: n.options.filter(
      (o) => !(o.name === "Title" && o.values.length <= 1),
    ),
    variants: n.variants.nodes.map((v) => ({
      id: v.id,
      title: v.title,
      available: v.availableForSale,
      selectedOptions: v.selectedOptions,
      price: v.price,
      compareAtPrice:
        v.compareAtPrice && Number(v.compareAtPrice.amount) > 0
          ? v.compareAtPrice
          : undefined,
    })),
    price: n.priceRange.minVariantPrice,
    compareAtPrice: Number(compareAt.amount) > 0 ? compareAt : undefined,
    available: n.availableForSale,
    isMock: false,
  };
}

// ---- public queries -----------------------------------------------------------

/**
 * First `limit` products, optionally filtered by a Storefront search query and
 * sorted. Callers must pass validated values (see parseProductParams).
 */
export async function getProducts(
  limit = 8,
  query = "",
  sort: SortValue = DEFAULT_SORT,
): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(SHOPIFY_TAG);

  const q = query.trim();
  if (!isShopifyConfigured()) {
    const matches = MOCK_PRODUCTS.filter(
      (p) => !q || p.title.toLowerCase().includes(q.toLowerCase()),
    );
    return sortInMemory(matches, sort).slice(0, limit);
  }
  try {
    const { sortKey, reverse } = sortToStorefront(sort, q.length > 0);
    const data = await storefront<{ products: { nodes: ShopifyProductNode[] } }>(
      `query Products($first: Int!, $query: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
        products(first: $first, query: $query, sortKey: $sortKey, reverse: $reverse) { nodes { ${LIST_FIELDS} } }
      }`,
      { first: limit, query: q || null, sortKey, reverse },
    );
    return data.products.nodes.map(mapNode);
  } catch (error) {
    console.error("[shopify] getProducts failed:", (error as Error).message);
    return [];
  }
}

export async function getProductByHandle(
  handle: string,
): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(SHOPIFY_TAG, `product:${handle}`);

  if (!isShopifyConfigured()) {
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
  }
  try {
    const data = await storefront<{ product: ShopifyProductNode | null }>(
      `query Product($handle: String!) { product(handle: $handle) { ${DETAIL_FIELDS} } }`,
      { handle },
    );
    return data.product ? mapNode(data.product) : null;
  } catch (error) {
    console.error(
      "[shopify] getProductByHandle failed:",
      (error as Error).message,
    );
    return null;
  }
}

/** Products for a list of handles, in the given order. Missing ones are skipped. */
export async function getProductsByHandles(
  handles: string[],
): Promise<Product[]> {
  const products = await Promise.all(handles.map((h) => getProductByHandle(h)));
  return products.filter((p): p is Product => p !== null);
}
