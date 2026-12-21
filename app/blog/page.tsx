import type { Metadata } from "next";
import { PostGrid } from "@/components/blog/post-card";
import { getBlogList } from "@/lib/builder/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Field transmissions, deck profiles and short fiction.",
};

export default async function BlogIndex() {
  const posts = await getBlogList();
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-semibold text-ink-0">Blog</h1>
      {posts.length === 0 ? (
        <p className="mt-8 text-ink-1">No posts yet.</p>
      ) : (
        <PostGrid posts={posts} />
      )}
    </div>
  );
}
