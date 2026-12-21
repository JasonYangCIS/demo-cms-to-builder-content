import type { FaqListProps } from "./faq-list.types";

/**
 * Contentful `FaqList` (a componentGeneric). Native <details>/<summary>, so it
 * is keyboard accessible and needs no JavaScript.
 *
 * Answers are sanitized on the server before they reach this component (see
 * lib/builder/sanitize-content.ts), so they are safe to inject here.
 */
export function FaqList({ heading, headingLevel = "h2", items = [] }: FaqListProps) {
  const rows = items.filter((i) => i.question);
  if (rows.length === 0) return null;
  const Heading = headingLevel;
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        {heading && (
          <Heading className="mb-6 font-display text-2xl font-bold tracking-wide text-ink-0">
            {heading}
          </Heading>
        )}
        <div className="divide-y divide-void-4 border-y border-void-4">
          {rows.map((item, i) => (
            <details key={`${item.question}-${i}`} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-0 [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden
                  className="font-mono text-xl text-cyan-2 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div
                className="mt-3 leading-7 text-ink-1 [&_a]:text-cyan-2 [&_a]:underline [&_p]:my-2"
                dangerouslySetInnerHTML={{ __html: item.answer ?? "" }}
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
