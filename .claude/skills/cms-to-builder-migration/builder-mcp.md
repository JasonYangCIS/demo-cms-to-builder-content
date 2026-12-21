# Optional: test your data structure with an agent and the Builder MCP

This note is optional and tool-specific. The rest of the skill works without it. Use it when you have an agent connected to Builder's MCP server ([docs](https://www.builder.io/c/docs/mcp-builder-server)) and want to check the mapping on a few entries before writing a migration script.

## Why

The mapping is the highest-leverage decision, and the pilot is a bad place to find out it is wrong. A structure test makes a throwaway model and a few entries in a sandbox, reads them back, and shows how your content really lands. It answers "does this shape work?" It does not answer "does this scale?"

## Where it fits

Between Mapping and Pilot in `playbook.md`, as phase 2b. Its output is a revised mapping and a short list of observed behaviors, not migrated content.

## Safety (these follow the firm rules in `SKILL.md`)

- Sandbox space only. Before any write, confirm which space the agent is connected to and that it is the sandbox. If you cannot tell, stop and ask.
- Drafts only. Nothing is published.
- Name everything with a prefix (for example `mig-test-`) so it can be found and removed.
- Creating models is a change to the space. Confirm in the questionnaire who may create models, and get that person's go-ahead.
- Use a few real or invented samples. Do not paste customer data or credentials into the chat.

## Steps

1. Read first: list the models, read the schema of any model you plan to reuse, and list registered components. Compare with the mapping.
2. Create the candidate model or models from the mapping, with the field types you chose.
3. Create 3 to 5 sample entries as drafts. Include the strange ones: rich text with embeds, a reference to another entry, a long text field, an asset, and a second locale if localization is in scope.
4. Read each entry back and check:
   - every field kept its value, and nothing was dropped or reshaped
   - for pages, both the URL and the targeting rule are set
   - how rich text was stored, and whether it renders acceptably in preview
   - whether references resolve, and to what depth
   - the stored shape of localized fields
5. Record what you saw in `migration-workspace/structure-test.md` as `observed` notes with the date and setup (space, model types, tool used). Fix the mapping where it failed, then repeat for the changed parts.
6. Clean up the test models and entries, or list them so someone can.

## Using the MCP for the pilot (optional)

The same connection can write the pilot entries, which suits small and exploratory runs, and exceptions that a script handles badly.

- Keep the pilot rules from `playbook.md`: one content type, around 10 entries, a sandbox, drafts only, and a human review before anything else.
- Write each entry's URL and targeting rule together, then read it back and check both. A stored URL alone does not mean the page is served.
- An agent doing one call per entry is slow and has no built-in log. Keep your own record of what was written, when, and the source ID of each entry, in `migration-workspace/`. Check for an existing entry before retrying a create that timed out, because a retry can duplicate it.
- For waves and large runs, the Write API from a script is likely a better fit. Throughput through the MCP at volume is untested. Before choosing, run one entry through each path in your own space and compare the stored result.

## What it cannot tell you

- Throughput, rate limits, or behavior at volume.
- Whether the Write API behaves the same way. Earlier notes found the connector and the Write API differ (see `builder-gotchas.md`). Repeat one entry through your real migration path before the pilot.
- How things look to a visitor on the live site.

## Things to know about the tools (`observed`, one session, 2026-12-21)

- The tools available to one agent session covered listing and reading models and content, creating and updating models, creating and updating content, searching assets, and reading registered components, locales, and templates. They had no delete operation for models or entries. Plan cleanup by archiving or deleting in the Builder UI, or through the Write API. Check what your own connection offers.
- Tool names and behavior change. `unverified`: field type coverage when creating models, and how block-structured content is written. Test with one entry first.
