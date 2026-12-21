# Using your app's code as context (optional)

If you run this skill from inside your application's repo, the agent can read your code and pre-fill parts of the interview. This step is optional. The skill works without it, so skip it when there is no app code yet.

Code shows what your app does. It does not show what is in your Builder space. Treat everything found here as "from code, please confirm".

## Rules for this step

- Never open or print secrets: `.env` files, key files, or credential stores. Note only the names of environment variables, never their values.
- Read only what is needed. Do not copy large parts of the code into the workspace.
- Write findings to `migration-workspace/code-context.md`, which is git-ignored. Keep it free of secrets and customer data.
- Mark each finding with the file it came from, and with "confirm" so the user checks it.
- If the folder does not look like an app, say so and move on to the interview.

## What to look for

| Area | What to find | What it feeds |
| --- | --- | --- |
| Builder in the app | Which Builder SDK and framework are used, which models are fetched, how pages are routed, whether preview is set up | Target questions in `questionnaire.md` |
| Custom components | Components registered with the Builder SDK: names, inputs (props), and whether they accept child content | The mapping decision: which source content can use an existing component, and what must be built first |
| Design system | Tokens, shared components, styling approach | Whether migrated content should use existing components |
| Routing and URLs | Route files, dynamic routes, rewrites, base paths, locale prefixes | URL and SEO questions, same-URL risks |
| Redirects and SEO | Existing redirect rules, sitemap generation, meta tag handling, canonical logic | Redirect owner, the fields that must carry over |
| Source CMS | The old CMS's client calls, types, schemas, content queries | Content types and fields, without needing an export first |
| Localization | Locale config, locale routing, translation helpers | Localization questions |
| Integrations | Commerce, search, analytics, webhooks, preview | Integration risks in `considerations.md` |
| Credentials | Names of environment variables used for each service | Who holds the keys. Never the values |

## What the code cannot tell you

Ask the user, or check the space, for these:

- Which models and components are registered in the Builder space itself. In testing, a space listed an app's registered components only while the app or its preview was connected, so the app and the space can disagree. (observed, one sandbox space)
- Whether localization is enabled in the space.
- Which custom targeting attributes exist.
- Which content is live, and how much of the old CMS is dead or duplicate.
- Who approves the mapping and who may publish.

## Output

`migration-workspace/code-context.md` should list:

1. The app type and Builder wiring found, with file references.
2. A component inventory: name, key inputs, and a note on what content it could carry.
3. Routing, redirect, and locale findings.
4. The old CMS's content types and fields, if found in code.
5. Environment variable names in use (no values).
6. Open items the code could not answer.

Then use it to pre-fill the questionnaire. Mark each pre-filled answer "from code, confirm" and have the user check them.
