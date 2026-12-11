import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import type { ImageAsset } from "@/content/types";

export type PostMeta = {
  title: string;
  description: string;
  /** ISO date, e.g. 2026-11-18 */
  date: string;
  readingTime: string;
  category: string;
  cover: ImageAsset;
};

export type Post = PostMeta & { slug: string };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

/** Every .mdx file in /content/blog is a post. The file name is the URL slug. */
export function getPostSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getPostModule(slug: string): Promise<{ default: ComponentType; meta: PostMeta } | null> {
  if (!getPostSlugs().includes(slug)) return null;
  return import(`@/content/blog/${slug}.mdx`);
}

export async function getAllPosts(): Promise<Post[]> {
  const posts = await Promise.all(
    getPostSlugs().map(async (slug) => {
      const mod = await getPostModule(slug);
      return mod ? { ...mod.meta, slug } : null;
    }),
  );
  return posts.filter((p): p is Post => p !== null).sort((a, b) => b.date.localeCompare(a.date));
}
