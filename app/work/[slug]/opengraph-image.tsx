import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "ThePinklickMedia project";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return renderOg({
    eyebrow: c ? `${c.kind === "Concept" ? "Concept" : "Case study"} · ${c.brand}` : "Work",
    title: c?.headline ?? "Selected work",
    emphasis: c?.headlineEmphasis,
  });
}
