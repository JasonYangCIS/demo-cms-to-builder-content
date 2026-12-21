# Discovery questionnaire

Get an answer or a named owner for each row before the pilot. An unknown answer becomes a risk in `risks.md`.

Record, per row: Answer, Owner, Status (not asked, answered, blocked, not applicable).

## Source CMS

| Question | Why it matters | Decision needed |
| --- | --- | --- |
| Which CMS, and how can the content be read: API, export file, database dump, or rendered HTML? | Sets how content is extracted. | Read method and credentials owner |
| Is access strictly read-only? If an agent will read the source through an MCP server or connector, can any of its tools write? | Keeps the source safe. Some connectors expose write tools. | Scoped, revocable access, and tools the agent must not call (see `source-access.md`) |
| Entries per content type, and how much is dead or duplicate? | Often 30 to 60 percent should not move. | What to cut first |
| Is content structured types or HTML blobs? | Blobs mean parsing, not mapping. | Parsing approach |
| Published only, or drafts too? | May need a preview credential. | Draft scope |
| How is rich text stored, and which embeds and custom marks exist? | The main place fidelity is lost. | What degrades, and who accepts it |
| Is content still changing during the migration? | Needs a freeze or a delta plan. | Freeze date or sync approach |

## Target Builder space and content model

| Question | Why it matters | Decision needed |
| --- | --- | --- |
| Which content becomes pages, shared sections, inline components, or data records? | The highest-leverage mapping decision. | Mapping, approved in writing |
| Which page, section, data, and symbol models and registered components exist? | Content that needs a missing component cannot render. | What to build first |
| Can new models be created, or must content map onto existing ones? | Changes scope and ownership. | Who may create models |
| Which existing pages could collide with migrated URLs? | Same-URL pages need an explicit winner at publish time. | URL collision policy |
| Assets: keep in place or move into Builder? | Affects hot-linked URLs and de-duplication. | Asset approach |
| Is the content flat and small enough (for example a CSV of blog posts) for Builder's built-in import to do the job? | It may remove the need for scripting. It does not cover rich text, references, assets, or locales as far as the docs say. | Built-in import, or a scripted path |

## Localization

| Question | Why it matters | Decision needed |
| --- | --- | --- |
| Which locales exist, and which are in scope at launch versus later? | Each locale multiplies mapping, URLs, and checks. | Launch locale list |
| Does the source store locales per field, per entry, or per site? | Changes the data shape. | Source locale model |
| Is localization enabled in the target space, and is it on the space's plan? | Localization is a plan feature. If it is off, scope shrinks to one locale or waits. | Enable it, or defer locales |
| Inline localized fields (same structure per locale), or one entry per locale (structure may differ)? | Changes URLs, mapping, and checks. In the whole-entry approach a locale with no entry gets nothing. | Locale strategy |
| Fallback rules, locale URL structure, translations still in flight? | Drives redirects, SEO, and the freeze. | URL pattern and fallback behavior |

## Spaces and environments

| Question | Why it matters | Decision needed |
| --- | --- | --- |
| How many Builder spaces: sandbox, staging, production, or one per brand or region? | Each space needs its own key and mapping. | Space plan |
| Is there a sandbox for migration runs, and how does content reach production? | Entries can be copied between spaces in one organization from the UI, one at a time, and assets are not copied. Whole-space duplication is Enterprise only. (documented, see `builder-gotchas.md`) | Promotion method |
| Where do shared models and components live? | Avoids duplicating them across sites. | Owning space |
| Who has write access, and who holds the keys? | Keys are per space. | Access list |

## Personalization and targeting

| Question | Why it matters | Decision needed |
| --- | --- | --- |
| Which targeting does the source use: device, URL, audience, geography, A/B tests, schedules? | Anything beyond URL targeting needs its own pilot. | In scope now, or rebuilt later |
| Which custom targeting attributes exist in the space, and which must be created? | Rules cannot use attributes that do not exist. | Attribute list |
| Which rules depend on a customer data platform or user-attribute integration? | Adds an integration dependency. | Integration owner |
| How is priority decided when several entries match one URL? | Needs an explicit winner before publishing. | Priority or archive rule |
| Any start and end dates or recurrence on content? | Must carry over or be dropped on purpose. | Schedule handling |

## URLs and SEO

| Question | Why it matters | Decision needed |
| --- | --- | --- |
| Does every URL survive? Who owns redirects? | Missing redirects are the usual cause of an SEO drop. | Redirect owner and map |
| Which meta fields must carry over: title, description, canonical, Open Graph, structured data? | The target page model may lack fields for them. | Fields to add, or accept losing |
| Are internal links inside rich text rewritten? | Old paths break silently. | Link rewrite rule |
| What is the pre-cutover baseline for rankings, traffic, and crawl errors? | Without it you cannot say whether the migration hurt. | Baseline captured |
