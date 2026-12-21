import Link from "next/link";
import type { ReactNode } from "react";
import { BlogCta } from "@/components/builder/blog-cta/blog-cta";
import { SITE_URL } from "@/lib/site";

type Data = Record<string, unknown>;
type Ref = { value?: { data?: Data } } | undefined;

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

type Citation = { id?: string; title?: string; publisher?: string; url?: string; accessedAt?: string };

/** `citations` is a single object on some posts and a list on others. */
function citationsOf(raw: unknown): Citation[] {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === "object" ? [raw] : [];
  return list.flatMap((c: Record<string, unknown>) =>
    str(c.title) || str(c.url)
      ? [{ id: str(c.id), title: str(c.title), publisher: str(c.publisher), url: str(c.url), accessedAt: str(c.accessedAt) }]
      : [],
  );
}

const day = (iso?: string) => (iso && !Number.isNaN(Date.parse(iso)) ? new Date(iso).toISOString().slice(0, 10) : undefined);

/**
 * Template around a `blog-article` entry: the page's single H1 and byline, the
 * Builder body blocks (children, which start at H2), then the post-level CTA
 * and the citation list. Also emits Article JSON-LD.
 */
export function PostShell({ data, children }: { data: Data; children: ReactNode }) {
  const title = str(data.title) ?? "";
  const author = (data.author as Ref)?.value?.data;
  const authorName = str(author?.name);
  const authorSlug = str(author?.slug);
  const categories = (Array.isArray(data.categories) ? data.categories : []).flatMap((c: { category?: Ref }) => {
    const cd = c?.category?.value?.data;
    return str(cd?.name) && str(cd?.slug) ? [{ name: str(cd?.name)!, slug: str(cd?.slug)! }] : [];
  });
  const published = day(str(data.publishedAt));
  const updated = day(str(data.updatedAt));
  const reading = typeof data.readingTimeMinutes === "number" ? data.readingTimeMinutes : undefined;
  const cta = (data.cta ?? {}) as Record<string, unknown>;
  const citations = citationsOf(data.citations);
  const url = str(data.url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: str(data.seoDescription) ?? str(data.description),
    ...(url ? { mainEntityOfPage: `${SITE_URL}${url}` } : {}),
    ...(str(data.featuredImage) ? { image: str(data.featuredImage) } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(updated ? { dateModified: updated } : {}),
    ...(authorName ? { author: { "@type": "Organization", name: authorName } } : {}),
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12">
      <header className="mb-8">
        {categories.length > 0 && (
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-2">
            {categories.map((c, i) => (
              <span key={c.slug}>
                {i > 0 && " / "}
                <Link href={`/blog/category/${c.slug}`} className="hover:text-cyan-3">
                  {c.name}
                </Link>
              </span>
            ))}
          </p>
        )}
        <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-ink-0">{title}</h1>
        <p className="mt-4 font-mono text-xs text-ink-2">
          {authorName && (
            <>
              {authorSlug ? (
                <Link href={`/blog/author/${authorSlug}`} className="hover:text-cyan-3">
                  {authorName}
                </Link>
              ) : (
                authorName
              )}
              {" · "}
            </>
          )}
          {[published, updated && updated !== published ? `updated ${updated}` : undefined, reading && `${reading} min read`]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </header>

      {children}

      {(str(cta.heading) || str(cta.body) || str(cta.actionLabel)) && (
        <BlogCta
          heading={str(cta.heading)}
          body={str(cta.body)}
          actionLabel={str(cta.actionLabel)}
          actionHref={str(cta.actionHref)}
          variant="emphasis"
        />
      )}

      {citations.length > 0 && (
        <section aria-labelledby="sources" className="mt-10 border-t border-void-4 pt-6">
          <h2 id="sources" className="font-display text-lg font-semibold text-ink-0">
            Sources
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-1">
            {citations.map((c, i) => (
              <li key={c.id ?? i}>
                {c.url ? (
                  <a href={c.url} className="text-cyan-2 underline hover:text-cyan-3" rel="noopener">
                    {c.title ?? c.url}
                  </a>
                ) : (
                  c.title
                )}
                {c.publisher && <span className="text-ink-2">, {c.publisher}</span>}
                {day(c.accessedAt) && <span className="text-ink-2"> (accessed {day(c.accessedAt)})</span>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </article>
  );
}
