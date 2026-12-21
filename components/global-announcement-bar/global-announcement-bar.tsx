import { fetchOneEntry } from "@builder.io/sdk-react";
import { cacheLife, cacheTag } from "next/cache";
import { BuilderEntry } from "@/components/builder-entry/builder-entry";
import { HideInOtherModelEditor } from "./hide-in-other-model-editor";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;
const MODEL = "announcement-bar";

/**
 * The first published entry of the `announcement-bar` section model. Cached
 * for a few minutes (and tagged, so `revalidateTag("builder-announcement-bar")`
 * can refresh it), so pages do not wait on Builder for it.
 *
 * Errors are deliberately thrown, not caught, here: a thrown error is not
 * stored, so a brief Builder outage is not cached for the whole lifetime.
 */
async function getAnnouncementBar() {
  "use cache";
  cacheLife("minutes");
  cacheTag("builder-announcement-bar");
  return fetchOneEntry({ model: MODEL, apiKey });
}

/**
 * The site-wide announcement bar, shown above every page. <Content> renders
 * even when there is no entry (or the lookup fails), so the Builder editor can
 * open and edit the model from any page. A failed lookup shows no bar instead
 * of taking down every page.
 */
export async function GlobalAnnouncementBar() {
  const content = await getAnnouncementBar().catch((error: unknown) => {
    console.error("[builder] announcement-bar fetch failed:", (error as Error).message);
    return null;
  });
  return (
    <HideInOtherModelEditor model={MODEL}>
      <BuilderEntry content={content} apiKey={apiKey} model={MODEL} />
    </HideInOtherModelEditor>
  );
}
