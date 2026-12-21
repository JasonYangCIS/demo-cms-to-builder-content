# Builder-specific notes

These apply when the target is Builder.io. Notes labeled `observed` come from a small sandbox space and are not guarantees. The date and exact setup of that testing were not recorded (date and setup not recorded), so treat those notes as weaker evidence than a dated observation, and re-test them in your own space. See `docs/open-questions.md`. Notes labeled `documented` link to Builder's docs, read 2026-12-21. Docs change, so check the link. Either way, confirm in your own space with a one-entry test before relying on a note.

Not every unknown is open. Where the docs are silent, this file says so. Silent is not the same as safe.

## URL targeting is separate from the URL field

- A page carries a URL in its data and, separately, a targeting rule (a `urlPath is <url>` rule in `query`).
- In testing, a page created through the Write API without a `query` rule had an empty rule list, so it had no URL targeting.
- An update that sent only the URL field was ignored by the Write API. Sending the URL field and the `query` rule together changed both.
- Through the content connector, updating only the URL field changed that field and left the targeting rule unchanged. Setting the targeting rule needs the separate `targeting` input.
- Practical rule: set both, then read the entry back and check both.
- Verification should check the targeting rule, not only the stored URL, so a page that would not be served is caught.

## Same-URL pages

- More than one entry can share a URL. Builder decides which one serves by targeting and priority. (`unverified`: no label in the first draft, and the docs pages read on 2026-12-21 do not state the priority rules. Test it.)
- Drafts are not served, so a draft at an existing URL does not change the live site. (`unverified`: no label in the first draft, and the docs pages read do not say. Confirm in your space before relying on it for cutover.)
- Before publishing a page that shares a URL, choose the winner: archive the old page, or set targeting or priority.
- Unverified: how Builder breaks ties between two published pages with identical targeting. Test it.
- Decide a collision policy up front (block, allow drafts at the same URL, or rename). Two different source entries should not both be created at one URL by accident.

## Content connector versus the Write API

| Factor | Content connector | Write API |
| --- | --- | --- |
| Auth | Signs in as a user | A private key for the space |
| Driver | An agent, one call per entry | A script or any HTTP client |
| Volume | Good for pilots and exceptions. Throughput at scale is untested. | Better suited to bulk. You handle retries, rate limits, and logging. |
| Setting targeting | Separate `targeting` input | Send `query` with the update or create |
| Editing blocks | Metadata updates reject structural block edits. Blocks use separate source-edit tools. | A full block tree was accepted in an update |
| Publishing | A separate step needing explicit confirmation | Whatever the request says. You enforce draft-only yourself. |
| Guardrails | Some built in | None. The rules are yours to enforce |
| Audit trail | Not in your own logs unless you add it | Whatever you log |

- Small or exploratory work and exceptions fit the connector. Large or repeatable runs fit the API. Mixing them is common.
- Whichever is used, write both the URL and the targeting rule, and read back to confirm.
- Test one entry on each path in your own space. Rate limits, throughput, and field coverage (assets, references) are not established here.

## Other things to confirm in the space

- Which page, section, data, and symbol models and registered components exist.
- Whether localization is enabled.
- Which custom targeting attributes exist.
- Whether the page model has fields for SEO data (canonical, Open Graph, noindex). In the sandbox tested it had only title and description.
- Preview URLs shown by tools may be stale. Do not rely on them.

## Check Builder's built-in options before scripting

- `documented`: Builder Agent in the Content UI has an `import-records` skill that imports a CSV into an existing model, maps columns to fields, shows the first five rows for review, and asks for approval. It creates content as a draft unless told to publish. The docs name only CSV and state no row or file limit. Page creation from a sitemap, CSV, or URL (`scaffold-site`) asks for approval five pages at a time. ([docs](https://www.builder.io/c/docs/builder-agent-for-content))
- Implication: a small, flat migration (for example blog posts exported to CSV) may need no scripting. It does not cover rich text conversion, references, assets, or locales, because the docs do not say it does. Test it on a few rows.
- `documented`: an entry can be copied to another space in the same organization from the entry's menu ("Copy to another space"). Assets are not copied. Download them and re-upload with the Upload API. Duplicating a whole space is Enterprise only. Moving between organizations goes through Builder Support. The page does not say whether drafts, published versions, references, or symbols come along, and describes no API for copying entries. ([docs](https://www.builder.io/c/docs/move-content-or-spaces))

## Write API (documented)

Source: [Write API](https://www.builder.io/c/docs/write-api), [Upload API](https://www.builder.io/c/docs/upload-api), [Private API keys](https://www.builder.io/c/docs/using-your-api-key).

- Auth is a private key sent as a bearer token. Only space admins can create one, and it grants write access to the space. Keep it server-side.
- `POST` creates an entry each time it is called, so a retried POST can create a duplicate. `PUT` creates or replaces the whole entry, and unspecified properties are deleted. `PATCH` updates only the fields sent.
- `published` can be `draft`, `published`, or `archived`. The default when it is omitted is not stated, so always set it.
- By default every Write API operation triggers webhooks. `?triggerWebhooks=false` suppresses them. A bulk migration can therefore fire rebuilds, search indexing, or notifications for every entry unless you decide this up front.
- The `query` targeting rule appears only in the create example. The docs do not say whether PATCH or PUT accept it or replace it. They also do not mention a `data.url` field. This is consistent with the observed behavior above, but the docs do not explain it. Keep testing both together.
- No rate limits and no batch endpoint are documented. One entry per request. Plan for retries and measure throughput in your own space.
- Assets: `POST /api/v1/upload` takes the raw file, under 100 MB, with optional name, alt text, title, and folder. It returns a CDN URL. The docs give no list of file types or request limits. The docs' URL-upload snippet looks broken, so test it rather than copying it.
- The Admin API (GraphQL) is for spaces, models, folders, assets, and users. Its overview lists no operation for content entries.

## References, models, and localization (documented)

- References and symbols load only when `enrich` is requested. Some read calls enrich by default and the list calls need it set. The docs give two different depth limits (three nested layers in one place, a maximum `enrichLevel` of 4 in another), so test the depth you need. The docs do not show how an unenriched reference is stored. ([docs](https://www.builder.io/c/docs/enrich))
- Page models require a URL. Section models make it optional. Data models hold structured data with no visual editing of the layout. ([page models](https://www.builder.io/c/docs/models-pages), [section models](https://www.builder.io/c/docs/models-sections), [data models](https://www.builder.io/c/docs/models-data))
- Localization is a plan feature (Pro and Enterprise per the docs), so check the space's plan. There are four approaches: inline (per field), whole entry, localized data models, and translation-provider integrations. ([intro](https://www.builder.io/c/docs/localization-intro))
  - Inline: mark a field as localized and give a value per locale. Fits identical structure across locales. Deleting a block removes it from every locale.
  - Whole entry: one entry per locale, targeted with a Locale target. Fits structure that differs. There is no default entry, so a locale with no matching entry receives nothing. ([inline](https://www.builder.io/c/docs/localization-inline), [whole entry](https://www.builder.io/c/docs/localization-whole-entry))
  - The docs read do not show the JSON shape of localized fields. Create one by hand in the UI and read it back before designing the mapping.
- The docs read do not say how Builder breaks ties between pages with the same URL, or whether drafts and scheduled content are served. The whole-entry page points to a priority section on the Scheduling page, which has not been read yet.
