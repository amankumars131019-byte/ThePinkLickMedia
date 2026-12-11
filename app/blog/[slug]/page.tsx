import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/sections/FinalCta";
import { PostCard } from "@/components/sections/PostCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/motion/TextReveal";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { getAllPosts, getPostModule, getPostSlugs } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mod = await getPostModule(slug);
  if (!mod) return {};
  return pageMetadata({
    title: mod.meta.title,
    description: mod.meta.description,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: mod.meta.date,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const mod = await getPostModule(slug);
  if (!mod) notFound();
  const { default: Content, meta } = mod;
  const more = (await getAllPosts()).filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="bg-ink-black pt-32 pb-section-sm text-pure-white md:pt-40 md:pb-section-md">
          <div className="container-site max-w-[960px]">
            <div className="animate-fade-up flex flex-wrap items-center gap-4">
              <SectionLabel tone="dark">{meta.category}</SectionLabel>
              <p className="font-mono text-mono-sm text-dark-muted uppercase">
                <time dateTime={meta.date}>{formatDate(meta.date, { day: "numeric", month: "long", year: "numeric" })}</time> · {meta.readingTime}
              </p>
            </div>
            <TextReveal as="h1" trigger="load" delay={0.1} text={meta.title} className="type-display-lg mt-8 text-balance" />
            <p className="animate-fade-up mt-6 text-[1.125rem] leading-[1.6] text-dark-muted [animation-delay:400ms] md:text-body-lg">{meta.description}</p>
          </div>
        </header>
        <div className="bg-warm-off-white">
          <div className="container-site max-w-[960px] pt-section-sm">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-light-outline bg-soft-blush">
              <Image src={meta.cover.src} alt={meta.cover.alt} fill priority sizes="(min-width: 1008px) 960px, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="container-site py-section-sm md:py-section-md">
            <div className="prose prose-lg mx-auto max-w-prose prose-headings:font-display prose-headings:font-medium prose-headings:tracking-[-0.02em] prose-h2:text-[2rem] prose-p:text-ink-black/80 prose-a:text-deep-magenta prose-strong:text-ink-black prose-li:text-ink-black/80 prose-li:marker:text-hot-pink">
              <Content />
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-posts" className="border-t border-light-outline bg-warm-off-white py-section-sm md:py-section-md">
          <div className="container-site">
            <div className="flex items-end justify-between gap-6">
              <h2 id="more-posts" className="type-headline-lg">
                Keep reading
              </h2>
              <Link href="/blog" className="type-mono-label text-deep-magenta hover:text-ink-black">
                All articles →
              </Link>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FinalCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: meta.title,
          description: meta.description,
          datePublished: meta.date,
          image: `${siteUrl}${meta.cover.src}`,
          url: `${siteUrl}/blog/${slug}`,
          author: { "@type": "Organization", name: site.name, url: siteUrl },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png` } },
        }}
      />
    </>
  );
}
