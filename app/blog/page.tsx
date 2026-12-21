import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBlogList, type BlogListItem } from "@/lib/builder/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Field transmissions, deck profiles and short fiction.",
};

function Card({ post }: { post: BlogListItem }) {
  const date = post.publishedAt ?? post.updatedAt;
  return (
    <li className="border border-void-4 bg-void-2 transition-colors hover:border-cyan-2/60">
      <Link href={post.url} className="flex h-full flex-col">
        {post.featuredImage && (
          <Image
            src={post.featuredImage}
            alt={post.featuredImageAlt ?? ""}
            width={640}
            height={320}
            className="h-40 w-full object-cover"
          />
        )}
        <div className="flex flex-1 flex-col gap-2 p-5">
          {post.categories.length > 0 && (
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-2">
              {post.categories.map((c) => c.name).join(" / ")}
            </p>
          )}
          <h2 className="font-display text-xl font-semibold text-ink-0">{post.title}</h2>
          {post.excerpt && <p className="leading-7 text-ink-1">{post.excerpt}</p>}
          <p className="mt-auto pt-2 font-mono text-xs text-ink-2">
            {[date && new Date(date).toISOString().slice(0, 10), post.readingTimeMinutes && `${post.readingTimeMinutes} min read`]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </Link>
    </li>
  );
}

export default async function BlogIndex() {
  const posts = await getBlogList();
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-semibold text-ink-0">Blog</h1>
      {posts.length === 0 ? (
        <p className="mt-8 text-ink-1">No posts yet.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.id} post={post} />
          ))}
        </ul>
      )}
    </div>
  );
}
