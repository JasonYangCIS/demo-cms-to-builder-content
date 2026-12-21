import {
  collectShopifyNeeds,
  EMPTY_SHOPIFY_DATA,
  type ShopifyData,
} from "@/lib/builder/shopify-data";
import { getProductByHandle, getProducts } from "./products";

/**
 * Fetch, on the server, every Shopify product the blocks of a Builder entry
 * will show. Reads go through the cached queries in ./products.
 */
export async function prefetchShopifyData(blocks: unknown): Promise<ShopifyData> {
  const needs = collectShopifyNeeds(blocks);
  if (needs.lists.size === 0 && needs.handles.size === 0) return EMPTY_SHOPIFY_DATA;

  const [lists, products] = await Promise.all([
    Promise.all(
      [...needs.lists].map(async ([key, { limit, query }]) => [key, await getProducts(limit, query)] as const),
    ),
    Promise.all(
      [...needs.handles].map(async (h) => [h, await getProductByHandle(h)] as const),
    ),
  ]);
  return { lists: Object.fromEntries(lists), byHandle: Object.fromEntries(products) };
}
