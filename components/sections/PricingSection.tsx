import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pricingTeaser } from "@/content/pricing";
import { PricingCards } from "./PricingCards";

/** Home page pricing: plan cards plus a link to the full pricing page. */
export function PricingSection() {
  return (
    <section id="pricing" className="bg-warm-off-white py-section-sm text-ink-black md:py-section-lg">
      <div className="container-site">
        <SectionHeading align="center" label={pricingTeaser.label} heading={pricingTeaser.heading} intro={pricingTeaser.intro} />
        <div className="mt-10 md:mt-14">
          <PricingCards />
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="/pricing" variant="outline-dark">
            {pricingTeaser.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
