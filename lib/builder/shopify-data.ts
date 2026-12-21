import type { Product } from "@/lib/shopify/products";
import { cleanQuery, DEFAULT_LIMIT, MAX_LIMIT } from "@/lib/shopify/query";

/**
 * Shopify data that the server pre-fetches for a Builder entry and hands to
 * <Content data={{ shopify }}>. Registered components read it from
 * `builderContext.rootState.shopify`, so published pages need no client-side
 * fetching. (Inside the Builder visual editor the content is not rendered by
 * our server, so the components fall back to /api/products there.)
 */
export interface ShopifyData {
  /** Product Grid results, keyed by listKey(limit, query). */
  lists: Record<string, Product[]>;
  /** Single products by handle. null = looked up, not found. */
  byHandle: Record<string, Product | null>;
}

export const EMPTY_SHOPIFY_DATA: ShopifyData = { lists: {}, byHandle: {} };

export function normalizeLimit(limit: unknown): number {
  const n = typeof limit === "number" ? limit : Number(limit);
  return Number.isFinite(n) && n >= 1 ? Math.min(Math.floor(n), MAX_LIMIT) : DEFAULT_LIMIT;
}

export const listKey = (limit: unknown, query: unknown): string =>
  `${normalizeLimit(limit)}|${cleanQuery(typeof query === "string" ? query : "")}`;

/** A handle that came from an editor-authored list item or text input. */
export function handlesOf(items: unknown): string[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    const raw =
      typeof item === "string"
        ? item
        : item && typeof item === "object"
          ? ((item as Record<string, unknown>).shopifyProductHandle ??
            (item as Record<string, unknown>).productHandle ??
            (item as Record<string, unknown>).handle)
          : undefined;
    return typeof raw === "string" && raw.trim() ? [raw.trim()] : [];
  });
}

export interface ShopifyNeeds {
  lists: Map<string, { limit: number; query: string }>;
  handles: Set<string>;
}

interface BlockLike {
  component?: { name?: string; options?: Record<string, unknown> };
  children?: BlockLike[];
}

/** Walk a Builder block tree and collect what the Shopify blocks will ask for. */
export function collectShopifyNeeds(blocks: unknown): ShopifyNeeds {
  const needs: ShopifyNeeds = { lists: new Map(), handles: new Set() };

  const visit = (list: unknown) => {
    if (!Array.isArray(list)) return;
    for (const block of list as BlockLike[]) {
      const name = block?.component?.name;
      const o = block?.component?.options ?? {};
      switch (name) {
        case "Product Grid": {
          const limit = normalizeLimit(o.limit);
          const query = cleanQuery(typeof o.query === "string" ? o.query : "");
          needs.lists.set(listKey(limit, query), { limit, query });
          break;
        }
        case "Product Card":
          if (typeof o.productHandle === "string" && o.productHandle.trim()) {
            needs.handles.add(o.productHandle.trim());
          }
          break;
        case "Product Grid Selected":
          handlesOf(o.handles).forEach((h) => needs.handles.add(h));
          break;
        case "Compare Cards":
          handlesOf(o.items).forEach((h) => needs.handles.add(h));
          break;
      }
      visit(block?.children);
    }
  };

  visit(blocks);
  return needs;
}
