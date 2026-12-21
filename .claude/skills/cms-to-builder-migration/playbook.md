# Phased playbook

Run the phases in order. Do not start the next phase until the gate is signed by a named person. The gates stop you from finding problems at the end.

| Phase | What happens | Exit criterion | Sign-off |
| --- | --- | --- | --- |
| 1. Inventory | Read-only counts of types, entries, references, and usage, summarized on one page. Check each count a second way, and keep a small raw sample in `migration-workspace/source/`. See `source-access.md`. | The inventory has been reviewed and what is in and out of scope is agreed. | Content owner |
| 2. Mapping | Propose how each content type maps to pages, components, or data. | Mapping approved in writing by a person who has read it. | Migration approver |
| 2b. Structure test (optional) | Make a throwaway model and 3 to 5 sample entries in a sandbox, read them back, and revise the mapping. One way to do it is `builder-mcp.md`. | The samples read back as intended, including rich text, references, and URL targeting. Findings are recorded. | Migration approver |
| 3. Pilot | One content type, around 10 entries, into a sandbox. | The result is checked independently and a human has reviewed samples. Stop and wait for review. | Pilot reviewer |
| 4. Waves | Run in growing batches (for example 10, then 100, then the rest) with a review between waves. | Each wave is checked, and failures are grouped by cause and fixed once. | Project lead |
| 5. Reconcile | Rewrite links and references, then check redirects and SEO fields. | No unresolved references. Redirect map reviewed. | SEO owner |
| 6. Cutover | Choose winners for same-URL pages, then publish. This is a separate decision. | Go or no-go recorded, with a rollback plan. | Publish authority |

## Properties every phase should have

State the property, then choose a way to get it. Do not prescribe the mechanism.

| Property | Ways to get it |
| --- | --- |
| The check is independent of whatever wrote the content. | An automated comparison, a second agent, a manual sample, or a mix. |
| A rerun does not create duplicates. | A tracking sheet, a database, or a naming convention. |
| You can say what was written, when, and by whom. | A log, a spreadsheet, or the target's own history. |
| You know what is done, in progress, and failed, and can resume. | A manifest, a checklist, or a board. |
| Structured content converts the same way every run. | Code, or a documented manual procedure for small migrations. |
| Bad output can be backed out. | Write to a sandbox first, keep changes reviewable before publish, and decide how stray drafts are cleaned up. |

## Notes

- Prove the real write path in the pilot. A mocked test can pass while real writes are wrong.
- Keep migration separate from redesign. Move content faithfully first.
