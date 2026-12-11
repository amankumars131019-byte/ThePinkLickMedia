import { getPostModule, getPostSlugs } from "@/lib/posts";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "ThePinklickMedia blog";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mod = await getPostModule(slug);
  return renderOg({ eyebrow: mod ? `Blog · ${mod.meta.category}` : "Blog", title: mod?.meta.title ?? "Ideas, insights & playbooks" });
}
