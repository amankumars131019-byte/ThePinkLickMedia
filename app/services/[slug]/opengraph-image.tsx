import { getService, services } from "@/content/services";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "ThePinklickMedia service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return renderOg({ eyebrow: s?.name ?? "Services", title: s?.headline ?? "Everything you need to grow online", emphasis: s?.headlineEmphasis });
}
