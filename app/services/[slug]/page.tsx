import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCallButton } from "@/components/layout/Booking";
import { Reveal } from "@/components/motion/Reveal";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { caseStudies } from "@/content/case-studies";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.seo.title, description: service.seo.description, path: `/services/${slug}` });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === slug);
  const related = caseStudies.filter((c) => c.services.some((s) => service.name.startsWith(s) || s.startsWith(service.shortName))).slice(0, 2);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <PageHero
        label={`Service ${String(index + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")} · ${service.name}`}
        headline={service.headline}
        emphasis={service.headlineEmphasis}
        intro={service.intro}
        aside={<ServiceIcon name={service.icon} className="hidden size-7 text-hot-pink sm:block" />}
      >
        <div className="animate-fade-up mt-10 [animation-delay:600ms]">
          <BookCallButton size="lg">{service.cta}</BookCallButton>
        </div>
      </PageHero>

      <section aria-labelledby="included-heading" className="bg-warm-off-white py-section-sm md:py-section-lg">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-32">
              <div className="overflow-hidden rounded-xl border border-light-outline bg-pure-white">
                <div className="relative aspect-[4/3]">
                  <Image src={service.preview.src} alt={service.preview.alt} fill loading="eager" sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <SectionLabel tone="plain">Who it&apos;s for</SectionLabel>
                  <p className="mt-3 text-body-md">{service.forWho}</p>
                </div>
              </div>
            </Reveal>
          </aside>
          <div className="lg:col-span-8 lg:pl-10">
            <SectionHeading id="included-heading" label="What's included" heading="Everything in the box" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {service.included.map((item, i) => (
                <Reveal as="li" key={item} delay={i * 0.05}>
                  <div className="flex h-full items-start gap-4 rounded-xl border border-light-outline bg-pure-white p-5 md:p-6">
                    <span className="type-mono-label pt-1 text-deep-magenta">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-body-md font-medium">{item}</span>
                    <Check className="size-5 shrink-0 text-deep-magenta" aria-hidden="true" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Process bordered />

      {related.length > 0 && (
        <section className="border-t border-light-outline bg-warm-off-white py-section-sm md:py-section-lg">
          <div className="container-site">
            <SectionHeading label="Related work" heading={`${service.shortName} work we've made`} />
            <div className="mt-10 grid items-start gap-6 md:mt-14 md:grid-cols-2 md:gap-10">
              {related.map((study, i) => (
                <Reveal key={study.slug} delay={i * 0.1}>
                  <CaseStudyCard study={study} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection />

      <section aria-label="Next service" className="border-t border-light-outline bg-warm-off-white py-section-sm">
        <div className="container-site">
          <Link href={`/services/${next.slug}`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="type-mono-label block text-muted-grey">Next service</span>
              <span className="type-service-row mt-2 block transition-colors group-hover:text-deep-magenta">{next.name}</span>
            </span>
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-light-outline bg-pure-white text-[1.5rem] transition-colors group-hover:border-hot-pink group-hover:bg-hot-pink" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>

      <FinalCta cta={service.cta} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.intro,
          serviceType: service.name,
          url: `${siteUrl}/services/${service.slug}`,
          provider: { "@type": "Organization", name: site.name, url: siteUrl },
          areaServed: site.areaServed.map((name) => ({ "@type": "Country", name })),
        }}
      />
    </>
  );
}
