import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/blog/post-card";
import { getPostsByCategory } from "@/lib/builder/blog";

// Slugs are not known at build time; render on demand (data is cached in lib/builder).
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = await getPostsByCategory(slug);
  if (!found) return {};
  return { title: found.category.name, description: found.category.description };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const found = await getPostsByCategory(slug);
  if (!found) notFound();
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-2">Category</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-ink-0">{found.category.name}</h1>
      {found.category.description && (
        <p className="mt-3 max-w-2xl leading-7 text-ink-1">{found.category.description}</p>
      )}
      <PostGrid posts={found.posts} />
    </div>
  );
}
