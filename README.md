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
- **Real 404s:** with Cache Components the page shell streams with a 200 before the route can call `notFound()`, so `proxy.ts` asks Builder whether an entry exists for the path first and rewrites to `app/builder-404` (a real 404) when it doesn't. If you add a new top-level route (e.g. `/blog`), add it to the matcher exclusions in `proxy.ts`, or the proxy will 404 it.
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
