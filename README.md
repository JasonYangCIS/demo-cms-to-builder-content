# demo-cms-to-builder-content

https://demo-cms-to-builder-content.vercel.app/

A [Next.js](https://nextjs.org) (App Router) site whose pages can be created and edited in [Builder Content](https://www.builder.io/c/docs/get-started-builder-content).

## Getting started

```bash
nvm use            # see .nvmrc
npm install
# set NEXT_PUBLIC_BUILDER_API_KEY (and optionally the Shopify variables in .env.example)
# in .env.local, or in .envrc if you use direnv (`direnv allow`)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`NEXT_PUBLIC_BUILDER_API_KEY` is the public API key of your Builder space. It is safe for client-side use, but keep it in `.env.local` or `.envrc` (both git-ignored) rather than in source.

## How Builder is wired in

- **SDK:** [`@builder.io/sdk-react`](https://www.builder.io/c/docs/developers).
- **Route:** `app/[[...page]]/page.tsx` is an optional catch-all (it also serves `/`) that fetches the Builder `page` entry matching the URL and renders it inside the root layout. Other existing routes (such as `/cart`) take precedence, and unknown paths without a Builder entry return a 404.
- **404s:** unknown paths render the site's not-found UI. With Cache Components the page shell streams before `notFound()` runs, so the HTTP status is 200 (a "soft 404"); Next.js adds a `noindex` tag so these URLs aren't indexed. For a true 404 status, check Builder in `proxy.ts` and rewrite to a route that calls `notFound()` (see the Next.js docs on streaming status codes).
- **Components:** `builder-registry.ts` registers the components editors can use in the visual editor: Hero Centered, Sigil Forge, List Icon, Product Grid, Product Card, Product Grid Selected, Compare Cards, FAQ List, Announcement Bar, Blog Callout, Blog CTA and Blog Table. Each lives in its own folder, `components/builder/<name>/`, as `<name>.tsx` (the component), `<name>.types.ts` (its prop types) and `<name>.builder.ts` (its Builder registration: display name and inputs). Helpers used by several components are in `components/builder/shared/`. They were rebuilt from the Contentful storefront's block registry. Text and Video use Builder's built-in blocks.
- **Shopify data:** the route fetches the entry, finds the Shopify blocks in it (`lib/builder/shopify-data.ts`), pre-fetches their products on the server (`lib/shopify/prefetch.ts`) and passes them to `<Content data={{ shopify }}>`. Blocks render from props. Only the Builder visual editor, where content is not rendered by our server, falls back to `/api/products`. Without Shopify env vars, blocks show labelled mock products.
- **Announcement bar:** the first entry of the `announcement-bar` section model, rendered above every page by `app/layout.tsx`.
- **Preview URL:** the `page` model's preview URL in Builder must point to a running copy of this site (`http://localhost:3000` for local editing).

### Adding a component for editors

1. Create a self-contained, props-driven component in `components/builder/<name>/<name>.tsx`.
2. Put its prop types in `<name>.types.ts`, then add `<name>.builder.ts` next to it, exporting a `RegisteredComponent` with a display name and typed `inputs` (with defaults), then add it to the list in `builder-registry.ts`.
3. Reload the editor. Unregistered components are silently dropped, so a page can render blank if one is missing.

Blocks that need server data: add the component's name to `collectShopifyNeeds` so it is pre-fetched. Register only section-level building blocks (hero, FAQ, pricing, ...), not layout primitives or app-specific screens.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: lint
