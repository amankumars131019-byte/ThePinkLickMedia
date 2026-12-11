import { Check } from "lucide-react";
import { BookCallButton } from "@/components/layout/Booking";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { plans } from "@/content/pricing";
import type { PricingPlan } from "@/content/types";
import { cn, formatUSD } from "@/lib/utils";

function PricingCard({ plan }: { plan: PricingPlan }) {
  const popular = plan.popular;
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-xl bg-pure-white p-6 md:p-8",
        popular ? "border-2 border-hot-pink shadow-popular" : "border border-light-outline",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-sans text-title-lg">{plan.name}</h3>
        {popular && <span className="type-mono-label rounded-full bg-soft-blush px-3 py-1 text-ink-black">Most popular</span>}
      </div>
      <p className="mt-1.5 text-body-sm text-muted-grey">{plan.bestFor}</p>
      <p className="mt-8 flex items-baseline gap-1">
        <span className="font-display text-[3rem] leading-none font-semibold tracking-[-0.03em]">{formatUSD(plan.priceUSD)}</span>
        <span className="font-mono text-mono-sm text-muted-grey">/mo</span>
        <span className="sr-only">USD per month</span>
      </p>
      <ul className="mt-8 flex flex-col gap-3.5" aria-label={`${plan.name} plan includes`}>
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-body-md">
            <Check className="mt-0.5 size-5 shrink-0 text-deep-magenta" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-10">
        {plan.ctaAction === "book" ? (
          <BookCallButton variant={popular ? "primary" : "dark"} fullWidth>
            {plan.cta}
          </BookCallButton>
        ) : (
          <Button href="/contact" variant={popular ? "primary" : "dark"} fullWidth>
            {plan.cta}
          </Button>
        )}
      </div>
    </div>
  );
}

export function PricingCards() {
  return (
    <ul className="grid gap-4 md:gap-6 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <Reveal as="li" key={plan.id} delay={i * 0.08}>
          <PricingCard plan={plan} />
        </Reveal>
      ))}
    </ul>
  );
}
