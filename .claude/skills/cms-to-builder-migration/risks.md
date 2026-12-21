# Risk rating and decision log

Rate each area after discovery, then revisit at every gate. These starting ratings are typical, not measured. Adjust them from your own answers.

| Area | Typical risk | What raises it |
| --- | --- | --- |
| URLs and SEO | High | Many URLs, no redirect owner, no baseline, same-URL pages |
| Rich text fidelity | High | Embeds, tables, custom marks, or legacy HTML |
| Localization | High | More than one locale, or no localization in the target space |
| Personalization and targeting | High | Audiences, A/B tests, or schedules beyond URL targeting |
| Content model mapping | Medium | Components missing in the target, unclear page versus component split |
| Structure and references | Medium | Circular or shared references, links to unpublished entries |
| Assets | Medium | Assets inside rich text, licensed or gated files |
| Scale and reliability | Medium | Tight rate limits, no content freeze, several operators |
| Integrations | Medium | Commerce, search, or partner feeds tied to the old CMS |
| Security and compliance | Medium | PII or regulated content, data residency rules |
| People and governance | Medium | No named approver or publish authority |
| Post-launch | Low | A hypercare contact and monitoring agreed in advance |

## Sizing signals

The work gets materially larger when any of these appear. Ask about them first.

- Several locales, or a locale model the target space does not support yet.
- More than one Builder space.
- Personalization or targeting beyond URL.
- Rich text with embedded entries, tables, or custom marks.
- Content that keeps changing during the migration, with no freeze possible.
- Deep integrations: commerce data, webhooks, search, analytics, partner feeds.

## Decision log

Keep every decision in one place so nobody has to rebuild the reasoning later.

| Decision | Options considered | Chosen | Owner | Date decided |
| --- | --- | --- | --- | --- |
| URL collision policy |  |  |  |  |
| Locale strategy |  |  |  |  |
| Space plan |  |  |  |  |
| Targeting in scope |  |  |  |  |
| Redirect owner |  |  |  |  |
| Freeze or delta plan | Freeze, or delta sync | Freeze effective 2026-12-20. No delta sync unless the freeze is lifted. Before the final run, re-check for entries with `sys.updatedAt` after 2026-12-20. | Jason Yang (calls and can lift the freeze) | 2026-12-20 |
| Publish authority |  |  |  |  |
