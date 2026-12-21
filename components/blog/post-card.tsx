import Image from "next/image";
import Link from "next/link";
import type { BlogListItem } from "@/lib/builder/blog";

/** Card used by the blog listing, category and author pages. */
export function PostCard({ post }: { post: BlogListItem }) {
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
            {[
              date && new Date(date).toISOString().slice(0, 10),
              post.readingTimeMinutes && `${post.readingTimeMinutes} min read`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </Link>
    </li>
  );
}

export function PostGrid({ posts }: { posts: BlogListItem[] }) {
  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  );
}
