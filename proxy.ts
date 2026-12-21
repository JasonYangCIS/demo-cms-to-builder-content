import { NextResponse, type NextRequest } from "next/server";

// With Cache Components the page shell is sent (status 200) before the
// catch-all route can call notFound(). Check Builder here, before rendering,
// so unknown paths get a real 404.
//
// Add any new top-level routes you create (e.g. "/blog") to the matcher
// exclusions below, otherwise this proxy will 404 them.
export const config = {
  matcher: ["/((?!_next|api|builder-404|.*\\..*).+)"],
};

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY;

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Let the Builder visual editor / preview through.
  for (const key of searchParams.keys()) {
    if (key.startsWith("builder.") || key.startsWith("__builder")) return;
  }
  if (!apiKey) return;

  try {
    const url = new URL("https://cdn.builder.io/api/v3/content/page");
    url.searchParams.set("apiKey", apiKey);
    url.searchParams.set("userAttributes.urlPath", pathname);
    url.searchParams.set("limit", "1");
    url.searchParams.set("fields", "id");
    url.searchParams.set("noTraverse", "true");

    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return; // fail open: let the page render and decide
    const { results } = (await res.json()) as { results?: unknown[] };
    if (!results?.length) {
      return NextResponse.rewrite(new URL("/builder-404", request.url));
    }
  } catch {
    // fail open on network errors / timeouts
  }
}
