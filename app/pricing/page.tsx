import type { Metadata } from "next";
import { BookCallLink } from "@/components/layout/Booking";
import { Reveal } from "@/components/motion/Reveal";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { PricingCards } from "@/components/sections/PricingCards";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { plans, pricingNotes, pricingPage } from "@/content/pricing";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — Monthly Content & Ads Plans",
  description: "Simple monthly plans from $799. No long contracts. Content, reels and ads for brands ready to grow.",
  path: "/pricing",
  absoluteTitle: true,
});

export default function PricingPage() {
  return (
    <>
      <PageHero label={pricingPage.label} headline={pricingPage.heading} emphasis={pricingPage.headingEmphasis} intro={pricingPage.intro} />
      <section aria-labelledby="plans-heading" className="bg-warm-off-white py-section-sm md:py-section-lg">
        <div className="container-site">
          <h2 id="plans-heading" className="sr-only">
            Monthly plans
          </h2>
          <PricingCards />
          <Reveal>
            <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
              <div className="flex flex-col items-start gap-5 rounded-xl border border-light-outline bg-pure-white p-6 md:p-8">
                <p className="text-body-md">{pricingNotes.oneOff}</p>
                <Button href="/contact" variant="dark" size="sm" className="mt-auto">
                  {pricingNotes.oneOffCta}
                </Button>
              </div>
              <div className="rounded-xl border border-light-outline bg-pure-white p-6 md:p-8">
                <p className="type-mono-label text-deep-magenta">Ad spend</p>
                <p className="mt-3 text-body-md">{pricingNotes.adSpend}</p>
              </div>
              <div className="rounded-xl border border-light-outline bg-pure-white p-6 md:p-8">
                <p className="type-mono-label text-deep-magenta">Not sure?</p>
                <p className="mt-3 text-body-md">
                  {pricingNotes.notSure}{" "}
                  <BookCallLink className="font-semibold text-deep-magenta underline underline-offset-4 hover:text-ink-black">Book a free call</BookCallLink>
                </p>
              </div>
            </div>
          </Reveal>
          <p className="mt-6 font-mono text-mono-sm text-muted-grey">All prices in US dollars (USD), billed monthly.</p>
        </div>
      </section>
      <FaqSection withSchema />
      <FinalCta />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: `${site.name} monthly plans`,
          url: `${siteUrl}/pricing`,
          itemListElement: plans.map((p) => ({
            "@type": "Offer",
            name: p.name,
            description: `${p.bestFor}: ${p.features.join(", ")}`,
            price: p.priceUSD,
            priceCurrency: "USD",
            priceSpecification: { "@type": "UnitPriceSpecification", price: p.priceUSD, priceCurrency: "USD", unitText: "MONTH" },
          })),
        }}
      />
    </>
  );
}
