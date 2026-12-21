# Post-content-migration tracker

Action items that must happen after, or alongside, the content migration but are not part of it. Items can be picked up by different developers: put a name in the Owner column when you take one, and update Status (open, in progress, done). Started 2026-12-21. Contact for the migration: Jason Yang.

## Site code (needed before the migrated content is visible or complete)

| # | Item | Why | Depends on | Status | Owner |
| --- | --- | --- | --- | --- | --- |

## Launch

| # | Item | Why | Status | Owner |
| --- | --- | --- | --- | --- |
| 6 | DNS and hosting cutover from the Contentful-backed app to the Builder-backed one (domain: https://demo-cms-to-builder-content.vercel.app/) | Outside the migration. Needs a go/no-go and a rollback plan. | open | unassigned |
| 8 | Lift the content freeze after the release (a check on 2026-12-21 found 0 Contentful entries updated since 2026-12-20) | Freeze is Jason Yang's call | open | Jason Yang |

## Cleanup

| # | Item | Why | Status | Owner |
| --- | --- | --- | --- | --- |
| 9 | Delete the three `mig-test-` draft entries from the structure test (a blog author, a blog category and a blog article) and the test asset `mig-test-builder-editorial-team-avatar.svg`, listed in `migration-workspace/structure-test.md` | The MCP has no delete tool, so this is done in the Builder UI. They would otherwise stay in the production space | open | unassigned |
| 10 | Revoke or rotate credentials used for the migration: Builder Upload API key, any Contentful token | Firm rule 4: credentials are revoked when done | open | unassigned |
| 11 | Remove the Contentful write-tool deny rules from `.claude/settings.local.json` if no longer wanted (they only affect Claude Code) | Housekeeping | open | unassigned |
| 12 | Decide what happens to the Contentful space after cutover (keep read-only, archive, or shut down) | Not discussed yet | open | unassigned |
| 18 | Archive the old draft entries (ids in `migration-workspace/manifest/entries.tsv`; new ids in `manifest/published-recreated.tsv`) | Each URL has an old draft and a new published entry until the drafts are archived. The MCP cannot archive | open | Jason Yang |
| 19 | Spot-check live pages and blog posts (long text blocks were not diffed character by character) | Success check is a human spot check (decided 2026-12-21) | open | Jason Yang |

## Content items to watch after migration

| # | Item | Why | Status | Owner |
| --- | --- | --- | --- | --- |
| 13 | Review the log of `canonicalUrl` values replaced with the Vercel domain | Each replacement is logged during the pilot and waves | open | unassigned |
| 14 | Product Grid `presentation` field was dropped | No Builder input. Revisit only if card layout looks wrong | open | unassigned |
| 16 | `/seed-landing` no longer exists | Dropped on purpose. Check nothing links to it. | open | unassigned |
| 17 | Localization is off in Builder (`en-US` only) | Turn it on later if more locales are added | open | unassigned |

## Accepted losses (from migration, 2026-12-21)
- Contentful version history and earlier published versions are not migrated (accepted by Jason Yang).
- Also not migrated: relatedPosts, editorialProfile, shopifyData, testBoolean, the "Drag to commune." Hero Split block on `/` (until the component exists), and the cut seed pages.

## Later
- Build a migration validator (replaces the manual spot check).
- Revoke the Contentful token and lift the content freeze after migration (Jason Yang).

## Final migration status (2026-12-21)

Migrated from Contentful (`w2rt9s1mwjcs`, master) to Builder ("Migration Contentful to Content"). Nothing was changed in Contentful.

| Group | Count | State in Builder |
| --- | --- | --- |
| Blog author and categories | 1 + 2 | published |
| Blog posts (`blog-article`) | 15 | published |
| Pages (home, product-card, ab-test, blog-architecture, env-asset-issue, 2 products, 2 collections) | 9 | published |
| `/schedule` page | 1 | draft (it was a draft in Contentful) |
| Announcement bar | 1 | published (source entry was an orphan test value) |
| Assets | 7 uploaded + 3 re-uploaded from another Builder space | in this space via the Upload API |

Omitted on purpose: the "Drag to commune." Hero Split block on `/` (no component yet), the cut seed pages (including `/seed-landing`), `ShopifyPluginRepro`, and the fields listed under Accepted losses.

Left as-is: the `shopifyProduct` JSON on `/collections/specified` still contains the old Builder space key (it is a Shopify plugin request, not an asset).

Open: see the tables above; all six gates are signed. Decisions are in `migration-workspace/decisions.md`.

## Checks still needed on the deployed site
- Home (`/`): the "Drag to commune." Hero Split block was added to the published Home entry on 2026-12-21 via MCP. It has no image (the source entry had none). Confirm it renders after the deploy (image full width with copy below on mobile; image left, copy right on desktop), and that the "Hero Split" component shows up in the Builder editor once it has been opened against the deployed site. It was not registered in the space yet when the block was written. It also did not appear on the local dev server right after the write (the Builder CDN may cache for a bit).
- Look at `/blog`, a post (byline, CTA, Sources list), `/blog/category/<slug>` and `/blog/author/<slug>`; confirm `/sitemap.xml`, `/llms.txt` and `/robots.txt` list the right URLs. `NEXT_PUBLIC_SITE_URL` can override the origin (defaults to the Vercel domain).
- Reopen the Home entry in the Builder editor and confirm the "Model Name Mismatch" dialog is gone (fix: `hide-in-other-model-editor.tsx`).
- Confirm the announcement bar text shows on the deployed site. It was not in the server HTML of `/` on the local dev server, possibly because its lookup is cached for a few minutes.
- Confirm `/` shows the Builder Home content (the starter `app/page.tsx` was removed).
