# Reading the source content

The skill works with any source CMS. This note covers how to read the source safely and where source data goes. It names no specific CMS.

## Ways to read the source

| Way | Good for | Watch for |
| --- | --- | --- |
| The source's API | Full and repeatable reads, counts, references | Rate limits, pagination, draft versus published access |
| An MCP server or connector for the source | An agent exploring the content model and sampling entries | It may expose write tools. Results may be paginated or truncated. Throughput is probably low. |
| An export file (JSON, CSV, XML) | Offline work, a frozen snapshot | It may omit drafts, references, locales, or assets. It may contain customer data. |
| A database dump | Complete data when no API exists | Needs parsing, and may hold more than you are allowed to move |
| Rendered HTML or a crawl | Legacy systems with no structured export | Parsing, not mapping. Fidelity and structure are lost. |

Mixing is common, for example an MCP server for the content model and sampling, plus the API or an export for the full run.

## Where source data goes

- Keep exports and samples in `migration-workspace/source/`. It is git-ignored, so customer data is not committed by accident. Check that it is ignored before saving anything (see `SKILL.md`).
- Do not paste whole exports or large entries into the conversation. Sample, and keep the raw files on disk.
- Keep a small raw sample of real entries (including the strangest few) in `source/`. It feeds the mapping, the structure test, and the pilot, and it makes a rerun reproducible.

## Read-only access

Rule 1 says the source is read-only. Ways to get that:

- Use a credential that cannot write: a delivery or read-only token, or a role without edit rights.
- If an MCP server or connector reads the source, list the tools it exposes. If any can create, update, delete, or publish, either use a credential that cannot do those things, or tell the agent which tools it must not call. Prefer enforcing it in the credential, because an instruction can be ignored.
- Record the credential's name and owner in `answers.md`. Never the value.

## What to record about the source

Add these to `migration-workspace/answers.md` with the read method:

- What the reader can and cannot see: drafts, preview content, archived entries, locales, assets, version history.
- Limits: page size, rate limits, size caps, and whether results are truncated.
- A count you checked a second way. An agent listing entries page by page can undercount without saying so. Compare its totals with the source's own count.
- An identifier for each source entry. Keep it on the migrated entry (a field, a tag, or a manifest) so a rerun does not create duplicates, and so redirect and reference maps can be built.

## What this note does not cover

- Source-specific behavior. If you learn something about your source's API or MCP server, record it in `migration-workspace/` and consider sharing it through `docs/engagement-retro-template.md`. Label it with the date and setup.
