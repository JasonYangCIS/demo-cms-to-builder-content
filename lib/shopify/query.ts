/**
 * Pure helpers for product search/sort, shared by the API route, the Shopify
 * query and the client controls. No framework imports, so they are easy to test.
 */

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "best-selling", label: "Best selling" },
  { value: "title-asc", label: "Title (A–Z)" },
  { value: "title-desc", label: "Title (Z–A)" },
  { value: "price-asc", label: "Price (low to high)" },
  { value: "price-desc", label: "Price (high to low)" },
  { value: "newest", label: "Newest" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const DEFAULT_SORT: SortValue = "relevance";
export const DEFAULT_LIMIT = 8;
export const MAX_LIMIT = 24;
export const MAX_QUERY_LENGTH = 100;

export const isSortValue = (v: unknown): v is SortValue =>
  SORT_OPTIONS.some((o) => o.value === v);

/** Trim, drop control characters, collapse whitespace, cap the length. */
export function cleanQuery(raw: string | null | undefined): string {
  return (raw ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_QUERY_LENGTH);
}

export interface ProductParams {
  query: string;
  sort: SortValue;
  limit: number;
}

/** Validate untrusted ?q=&sort=&limit= input. Never throws. */
export function parseProductParams(params: URLSearchParams): ProductParams {
  const sort = params.get("sort");
  const limit = Number.parseInt(params.get("limit") ?? "", 10);
  return {
    query: cleanQuery(params.get("q")),
    sort: isSortValue(sort) ? sort : DEFAULT_SORT,
    limit: Number.isFinite(limit)
      ? Math.min(Math.max(limit, 1), MAX_LIMIT)
      : DEFAULT_LIMIT,
  };
}

/**
 * Sort value -> Storefront `products(sortKey:, reverse:)` arguments.
 * RELEVANCE is only valid together with a search query, so without one the
 * default order is used.
 */
export function sortToStorefront(
  sort: SortValue,
  hasQuery: boolean,
): { sortKey: string | null; reverse: boolean } {
  switch (sort) {
    case "best-selling":
      return { sortKey: "BEST_SELLING", reverse: false };
    case "title-asc":
      return { sortKey: "TITLE", reverse: false };
    case "title-desc":
      return { sortKey: "TITLE", reverse: true };
    case "price-asc":
      return { sortKey: "PRICE", reverse: false };
    case "price-desc":
      return { sortKey: "PRICE", reverse: true };
    case "newest":
      return { sortKey: "CREATED_AT", reverse: true };
    case "relevance":
    default:
      return { sortKey: hasQuery ? "RELEVANCE" : null, reverse: false };
  }
}

interface Sortable {
  title: string;
  price?: { amount: string };
}

/** Same ordering, applied in memory (used for mock products). */
export function sortInMemory<T extends Sortable>(items: T[], sort: SortValue): T[] {
  const price = (p: T) => Number(p.price?.amount ?? 0);
  const out = [...items];
  switch (sort) {
    case "title-asc":
      return out.sort((a, b) => a.title.localeCompare(b.title));
    case "title-desc":
      return out.sort((a, b) => b.title.localeCompare(a.title));
    case "price-asc":
      return out.sort((a, b) => price(a) - price(b));
    case "price-desc":
      return out.sort((a, b) => price(b) - price(a));
    case "newest":
      return out.reverse();
    default:
      return out;
  }
}
