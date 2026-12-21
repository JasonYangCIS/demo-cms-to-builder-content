# demo-cms-to-builder-content

A [Next.js](https://nextjs.org) (App Router) site whose pages can be created and edited in [Builder Content](https://www.builder.io/c/docs/get-started-builder-content).

## Getting started

```bash
nvm use            # see .nvmrc
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_BUILDER_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`NEXT_PUBLIC_BUILDER_API_KEY` is the public API key of your Builder space. It is safe for client-side use, but keep it in `.env.local` rather than in source.

## How Builder is wired in

- **SDK:** [`@builder.io/sdk-react`](https://www.builder.io/c/docs/developers).
- **Route:** `app/[...page]/page.tsx` is a catch-all that fetches the Builder `page` entry matching the URL and renders it inside the root layout. Existing routes (such as `/`) take precedence, and unknown paths without a Builder entry return a 404.
- **404s:** unknown paths render the site's not-found UI. With Cache Components the page shell streams before `notFound()` runs, so the HTTP status is 200 (a "soft 404"); Next.js adds a `noindex` tag so these URLs aren't indexed. For a true 404 status, check Builder in `proxy.ts` and rewrite to a route that calls `notFound()` (see the Next.js docs on streaming status codes).
- **Components:** `builder-registry.ts` registers the components editors can use in the visual editor (Hero, Feature Grid, Call To Action). Their source lives in `components/builder/`.
- **Preview URL:** the `page` model's preview URL in Builder must point to a running copy of this site (`http://localhost:3000` for local editing).

### Adding a component for editors

1. Create a self-contained, props-driven component in `components/builder/`.
2. Register it in `builder-registry.ts` with a display name and typed `inputs` (with defaults).
3. Reload the editor. Unregistered components are silently dropped, so a page can render blank if one is missing.

Register only section-level building blocks (hero, FAQ, pricing, ...), not layout primitives or app-specific screens.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: lint
