import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCallButton } from "@/components/layout/Booking";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Chip } from "@/components/ui/Chip";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/content/case-studies";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: `${study.brand} — ${study.title}${study.kind === "Concept" ? " (Concept)" : ""}`,
    description: study.summary,
    path: `/work/${slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const next = getNextCaseStudy(slug);

  const meta = [
    { label: study.kind === "Concept" ? "Brand (concept)" : "Client", value: study.brand },
    { label: "Industry", value: study.industry },
    { label: "Country", value: study.country },
    ...(study.timeline ? [{ label: "Timeline", value: study.timeline }] : []),
    { label: "Services", value: study.services.join(", ") },
  ];

  return (
    <article>
      {/* Hero (design: case_study_kaya_botanics) */}
      <header className="bg-ink-black pt-32 pb-section-sm text-pure-white md:pt-40 md:pb-section-md">
        <div className="container-site">
          <div className="animate-fade-up flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <SectionLabel tone="dark">
              {study.kind === "Concept" ? "Concept" : "Case study"} · {study.industry}
            </SectionLabel>
            <ul className="flex flex-wrap gap-2" aria-label="Services">
              {study.categories.map((c) => (
                <li key={c}>
                  <Chip tone="dark">{c}</Chip>
                </li>
              ))}
            </ul>
          </div>
          <p className="type-mono-label animate-fade-up mt-10 text-dark-muted">{study.brand}</p>
          <TextReveal
            as="h1"
            trigger="load"
            delay={0.1}
            text={study.headline}
            emphasis={study.headlineEmphasis}
            className="type-display-xl mt-4 max-w-[20ch] text-balance"
          />

          {study.results.length > 0 ? (
            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-glass-border pt-10 md:grid-cols-4">
              {study.results.map((r) => (
                <div key={r.label} className="flex flex-col-reverse">
                  <dt className="type-mono-label mt-3 text-dark-muted">{r.label}</dt>
                  <dd className="font-display text-[2.75rem] leading-none font-semibold tracking-[-0.03em] text-hot-pink md:text-[4rem]">{r.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="animate-fade-up mt-8 max-w-2xl text-[1.125rem] leading-[1.6] text-dark-muted [animation-delay:450ms] md:text-body-lg">
              {study.summary}
            </p>
          )}
        </div>
      </header>

      <div className="bg-warm-off-white">
        {/* Cover */}
        <div className="container-site pt-section-sm">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-light-outline bg-soft-blush md:aspect-[16/9]">
              <Image src={study.cover.src} alt={study.cover.alt} fill priority sizes="(min-width: 1328px) 1280px, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>

        {/* Body */}
        <div className="container-site grid gap-12 py-section-sm md:py-section-lg lg:grid-cols-12 lg:gap-6">
          <aside className="lg:col-span-4">
            <div className="flex flex-col gap-6 lg:sticky lg:top-32">
            <dl className="flex flex-col gap-6">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="type-mono-label text-deep-magenta">{m.label}</dt>
                  <dd className="mt-2 text-body-md text-muted-grey">{m.value}</dd>
                </div>
              ))}
            </dl>
              {study.kind === "Concept" && (
                <p className="rounded-md border border-light-outline bg-pure-white p-4 font-mono text-mono-sm text-muted-grey">
                  Concept project: speculative work made to show our approach. Not commissioned by, or affiliated with, any real brand.
                </p>
              )}
            </div>
          </aside>

          <div className="flex flex-col gap-section-sm lg:col-span-8 lg:pl-6">
            <section aria-labelledby="challenge">
              <TextReveal as="h2" id="challenge" text="The challenge" className="type-headline-lg" />
              <Reveal>
                <p className="mt-5 text-[1.125rem] leading-[1.6] text-muted-grey md:text-body-lg">{study.challenge}</p>
              </Reveal>
            </section>

            <section aria-labelledby="what-we-did">
              <TextReveal as="h2" id="what-we-did" text="What we did" className="type-headline-lg" />
              <ol className="mt-6 grid gap-4 md:grid-cols-2">
                {study.whatWeDid.map((item, i) => (
                  <Reveal as="li" key={item} delay={i * 0.05}>
                    <div className="h-full rounded-xl border border-light-outline bg-pure-white p-6">
                      <p className="type-mono-label text-deep-magenta">{String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-3 text-body-md">{item}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </section>

            {study.results.length > 0 && (
              <section aria-labelledby="results">
                <TextReveal as="h2" id="results" text="The results" className="type-headline-lg" />
                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  {study.results.map((r) => (
                    <div key={r.label} className="flex flex-col-reverse rounded-xl border border-light-outline bg-pure-white p-6">
                      <dt className="type-mono-label mt-3 text-muted-grey">{r.label}</dt>
                      <dd className="font-display text-[2.5rem] leading-none font-semibold text-deep-magenta">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </div>

        {/* Gallery */}
        {study.gallery.length > 0 && (
          <section aria-label="Gallery" className="container-site grid gap-6 pb-section-sm md:grid-cols-2 md:pb-section-lg">
            {study.gallery.map((img, i) => (
              <Reveal key={img.src} delay={i * 0.1}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-light-outline bg-soft-blush">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 620px, 100vw" className="object-cover transition-transform duration-500 ease-card group-hover:scale-[1.04]" />
                </div>
              </Reveal>
            ))}
          </section>
        )}

        {/* Client quote (real, with permission) */}
        {study.quote && (
          <section aria-label="Client quote" className="bg-ink-black py-section-sm text-pure-white md:py-section-lg">
            <figure className="container-site max-w-4xl text-center">
              <blockquote className="type-headline-lg text-balance">&ldquo;{study.quote.text}&rdquo;</blockquote>
              <figcaption className="type-mono-label mt-8 text-dark-muted">
                {study.quote.name}, {study.quote.role}, {study.quote.company}
              </figcaption>
            </figure>
          </section>
        )}

        {/* Next case study + CTA */}
        <section aria-label="Next project" className="border-t border-light-outline py-section-sm md:py-section-md">
          <div className="container-site flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <Link href={`/work/${next.slug}`} className="group block" data-cursor="view" data-cursor-label="Next">
              <span className="type-mono-label block text-muted-grey">Next case study</span>
              <span className="type-display-lg mt-3 block transition-colors group-hover:text-deep-magenta">{next.brand} →</span>
              <span className="mt-2 block text-body-md text-muted-grey">{next.title}</span>
            </Link>
            <BookCallButton size="lg">Book a Free Call</BookCallButton>
          </div>
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${study.brand} — ${study.title}`,
          description: study.summary,
          url: `${siteUrl}/work/${study.slug}`,
          image: `${siteUrl}${study.cover.src}`,
          creator: { "@type": "Organization", name: site.name, url: siteUrl },
        }}
      />
    </article>
  );
}
