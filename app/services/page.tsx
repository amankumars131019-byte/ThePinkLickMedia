import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services, servicesPage } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services — Social, Reels, Ads & Branding",
  description:
    "Social media management, short-form video, Meta and Google ads, branding, AI content and websites under one roof.",
  path: "/services",
  absoluteTitle: true,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label={servicesPage.label}
        headline={servicesPage.heading}
        emphasis={servicesPage.headingEmphasis}
        intro={servicesPage.intro}
      />
      <section aria-label="Our services" className="bg-warm-off-white py-section-sm md:py-section-lg">
        <ul className="container-site grid gap-6 md:grid-cols-2 md:gap-8">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={(i % 2) * 0.08}>
              <ServiceCard service={service} index={i} />
            </Reveal>
          ))}
        </ul>
      </section>
      <Process bordered />
      <FinalCta />
    </>
  );
}
