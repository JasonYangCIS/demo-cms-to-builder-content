"use client";

import type { BuilderContextInterface } from "@builder.io/sdk-react";
import { useEffect, useState } from "react";
import { listKey, type ShopifyData } from "@/lib/builder/shopify-data";
import type { Product } from "@/lib/shopify/products";

const serverData = (ctx?: BuilderContextInterface): Partial<ShopifyData> =>
  ((ctx?.rootState as Record<string, unknown> | undefined)?.shopify as
    | Partial<ShopifyData>
    | undefined) ?? {};

/**
 * Products for a Product Grid. Published pages get them from the server
 * pre-fetch (no request is made). Only when the server did not provide them,
 * which is the Builder visual editor, does this fall back to /api/products.
 */
export function useProductList(
  ctx: BuilderContextInterface | undefined,
  limit: unknown,
  query: unknown,
): Product[] | undefined {
  const key = listKey(limit, query);
  const prefetched = serverData(ctx).lists?.[key];
  const [fetched, setFetched] = useState<{ key: string; products: Product[] }>();

  useEffect(() => {
    if (prefetched) return;
    const [lim, ...q] = key.split("|");
    const qs = new URLSearchParams({ q: q.join("|"), limit: lim });
    const abort = new AbortController();
    fetch(`/api/products?${qs}`, { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { products: Product[] }) => setFetched({ key, products: d.products }))
      .catch(() => {});
    return () => abort.abort();
  }, [key, prefetched]);

  return prefetched ?? (fetched?.key === key ? fetched.products : undefined);
}

/** Products for a list of handles, in order. Missing handles are skipped. */
export function useProductsByHandles(
  ctx: BuilderContextInterface | undefined,
  handles: string[],
): Product[] | undefined {
  const byHandle = serverData(ctx).byHandle ?? {};
  const missing = handles.filter((h) => !(h in byHandle));
  const missingKey = missing.join(",");
  const [fetched, setFetched] = useState<Record<string, Product | null>>({});

  useEffect(() => {
    if (!missingKey) return;
    const abort = new AbortController();
    fetch(`/api/products?handles=${encodeURIComponent(missingKey)}`, { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { products: Product[] }) =>
        setFetched((prev) => ({
          ...prev,
          // Handles Shopify did not return are recorded as null: looked up, not found.
          ...Object.fromEntries(missingKey.split(",").map((h) => [h, null])),
          ...Object.fromEntries(d.products.map((p) => [p.handle, p])),
        })),
      )
      .catch(() => {});
    return () => abort.abort();
  }, [missingKey]);

  const settled = missing.every((h) => h in fetched);
  if (missing.length > 0 && !settled) return undefined;
  return handles.flatMap((h) => {
    const p = byHandle[h] ?? fetched[h] ?? null;
    return p ? [p] : [];
  });
}
