import { sanitizeBlogHtml } from "@/lib/sanitize";

interface BlockLike {
  component?: { name?: string; options?: Record<string, unknown> };
  children?: BlockLike[];
}

/**
 * Sanitize the HTML held in rich-text inputs, on the server, before an entry
 * is handed to the client. Keeps sanitize-html out of the browser bundle.
 * Returns a copy; the fetched entry is not modified.
 *
 * Inside the Builder visual editor, content is edited and rendered in the
 * browser and skips this step, which is acceptable because only signed-in
 * editors can put content there.
 */
export function sanitizeRichTextInputs<T>(content: T): T {
  if (!content) return content;
  const copy = structuredClone(content) as { data?: { blocks?: BlockLike[] } };

  const visit = (blocks: BlockLike[] | undefined) => {
    for (const block of blocks ?? []) {
      if (block.component?.name === "FAQ List") {
        const items = block.component.options?.items;
        if (Array.isArray(items)) {
          for (const item of items) {
            if (item && typeof item.answer === "string") {
              item.answer = sanitizeBlogHtml(item.answer);
            }
          }
        }
      }
      visit(block.children);
    }
  };
  visit(copy.data?.blocks);
  return copy as T;
}
