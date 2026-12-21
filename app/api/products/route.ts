import { parseProductParams } from "@/lib/shopify/query";
import { getProducts, getProductsByHandles } from "@/lib/shopify/products";

const HANDLE = /^[a-z0-9][a-z0-9-]{0,254}$/;
const MAX_HANDLES = 24;

/**
 * GET /api/products?q=&sort=&limit=  : product search for the Product Grid
 *     controls (runs only when a visitor changes the search or sort).
 * GET /api/products?handles=a,b,c    : products by handle, in that order. Used
 *     only inside the Builder visual editor, where content is not rendered on
 *     our server and so cannot be pre-fetched.
 *
 * Input is validated and clamped; results come from the same cached Storefront
 * queries the pages use, and contain only public product data.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;

  const rawHandles = params.get("handles");
  const products = rawHandles
    ? await getProductsByHandles(
        rawHandles
          .split(",")
          .map((h) => h.trim())
          .filter((h) => HANDLE.test(h))
          .slice(0, MAX_HANDLES),
      )
    : await (async () => {
        const { query, sort, limit } = parseProductParams(params);
        return getProducts(limit, query, sort);
      })();

  return Response.json(
    { products },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    },
  );
}
