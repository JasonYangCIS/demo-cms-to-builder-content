"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SORT_OPTIONS, type SortValue } from "@/lib/shopify/query";
import type { Product } from "@/lib/shopify/products";
import type { ProductGridControlsProps, ProductGridStatus } from "./product-grid.types";
import { ProductCardView } from "@/components/builder/shared/product-card-view";

const DEBOUNCE_MS = 300;

/**
 * ProductGrid with search and sort (Builder's enableControls). The first page
 * is rendered on the server; changing a control fetches /api/products, so
 * search covers the whole catalogue, not just the products shown.
 */
export function ProductGridControls({
  initialProducts,
  limit,
  baseQuery = "",
  variant,
  heading,
  headingLevel = "h2",
}: ProductGridControlsProps) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortValue>("relevance");
  const [status, setStatus] = useState<ProductGridStatus>("idle");

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const controller = useRef<AbortController | undefined>(undefined);
  const searchId = useId();
  const sortId = useId();
  const Heading = headingLevel;

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      controller.current?.abort();
    },
    [],
  );

  async function load(nextSearch: string, nextSort: SortValue) {
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    setStatus("loading");

    const q = [baseQuery, nextSearch].filter(Boolean).join(" ");
    const qs = new URLSearchParams({ q, sort: nextSort, limit: String(limit) });
    try {
      const res = await fetch(`/api/products?${qs}`, { signal: abort.signal });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { products: Product[] };
      setProducts(data.products);
      setStatus("idle");
    } catch (error) {
      if ((error as Error).name === "AbortError") return; // superseded
      setStatus("error");
    }
  }

  function onSearch(value: string) {
    setSearch(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void load(value, sort), DEBOUNCE_MS);
  }

  function onSort(value: SortValue) {
    setSort(value);
    clearTimeout(timer.current);
    void load(search, value);
  }

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        {heading && (
          <Heading className="mb-6 font-display text-3xl font-bold tracking-wide text-ink-0">
            {heading}
          </Heading>
        )}

        <form
          role="search"
          aria-label="Filter products"
          onSubmit={(e) => {
            e.preventDefault();
            clearTimeout(timer.current);
            void load(search, sort);
          }}
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <label htmlFor={searchId} className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-2">
              Search
            </label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              maxLength={100}
              autoComplete="off"
              className="w-full border border-void-4 bg-void-2 px-3 py-2 text-ink-0 placeholder:text-ink-3 focus:border-cyan-2"
              placeholder="Search products"
            />
          </div>
          <div>
            <label htmlFor={sortId} className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-2">
              Sort by
            </label>
            <select
              id={sortId}
              value={sort}
              onChange={(e) => onSort(e.target.value as SortValue)}
              className="w-full border border-void-4 bg-void-2 px-3 py-2 text-ink-0 focus:border-cyan-2 sm:w-56"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </form>

        <p role="status" aria-live="polite" className="mb-4 font-mono text-xs uppercase tracking-widest text-ink-2">
          {status === "loading"
            ? "Loading…"
            : status === "error"
              ? "Could not load products. Try again."
              : `${products.length} ${products.length === 1 ? "product" : "products"}`}
        </p>

        {products.length === 0 && status === "idle" ? (
          <p className="py-10 text-ink-1">No products match your search.</p>
        ) : (
          <ul
            aria-busy={status === "loading"}
            className={`grid grid-cols-2 gap-4 transition-opacity lg:grid-cols-4 ${status === "loading" ? "opacity-60" : ""}`}
          >
            {products.map((product) => (
              <li key={product.handle}>
                <ProductCardView product={product} variant={variant} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
