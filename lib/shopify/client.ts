/**
 * Minimal Shopify Storefront API client (server-side only).
 *
 * No framework imports, so it can run in tests and scripts. Credentials come
 * from SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_API_TOKEN and are never
 * logged or hard-coded.
 */
const DEFAULT_API_VERSION = "2025-07";

/** SHOPIFY_STOREFRONT_API_VERSION overrides the default; anything not shaped like YYYY-MM is ignored. */
export function apiVersion(env: Record<string, string | undefined> = process.env): string {
  const v = env.SHOPIFY_STOREFRONT_API_VERSION;
  return v && /^\d{4}-\d{2}$/.test(v) ? v : DEFAULT_API_VERSION;
}

export function isShopifyConfigured(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(env.SHOPIFY_STORE_DOMAIN && env.SHOPIFY_STOREFRONT_API_TOKEN);
}

export async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const res = await fetch(
    `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/${apiVersion()}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": String(
          process.env.SHOPIFY_STOREFRONT_API_TOKEN,
        ),
      },
      body: JSON.stringify({ query, variables }),
    },
  );
  if (!res.ok) throw new Error(`Shopify Storefront API responded ${res.status}`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) {
    throw new Error(`Shopify Storefront API: ${json.errors[0].message}`);
  }
  return json.data as T;
}
