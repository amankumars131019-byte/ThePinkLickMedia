import type { PricingPlan } from "./types";

/** Pricing in USD. Suggested starting points from the copy doc; adjust once you know delivery cost. */
export const pricingPage = {
  label: "Pricing",
  heading: "Simple plans. Real results.",
  headingEmphasis: "Real results.",
  intro: "Monthly plans with no long contracts. Cancel anytime with 30 days' notice.",
};

export const pricingTeaser = {
  label: "Pricing",
  heading: "Simple plans. No long contracts.",
  intro: "Pick a plan, cancel anytime with 30 days' notice.",
  cta: "See Pricing",
};

export const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceUSD: 799,
    bestFor: "New brands getting consistent",
    features: ["12 posts/carousels", "4 reels", "1 platform", "Captions", "Scheduling", "Monthly report"],
    cta: "Start with Starter",
    ctaAction: "book",
  },
  {
    id: "growth",
    name: "Growth",
    priceUSD: 1499,
    bestFor: "Brands ready to grow fast",
    features: [
      "16 posts/carousels",
      "8 reels",
      "2 platforms",
      "Meta Ads management (ad spend separate)",
      "Community management",
      "Bi-weekly reports",
    ],
    cta: "Choose Growth",
    ctaAction: "book",
    popular: true,
  },
  {
    id: "scale",
    name: "Scale",
    priceUSD: 2999,
    bestFor: "Brands that want a full content team",
    features: [
      "20 posts/carousels",
      "15 reels",
      "3 platforms",
      "Meta + Google Ads",
      "AI content shoots",
      "Monthly strategy call",
      "Weekly reports",
    ],
    cta: "Talk to Us",
    ctaAction: "contact",
  },
];

export const pricingNotes = {
  oneOff: "One-off projects (branding, websites, AI shoots) are quoted separately.",
  oneOffCta: "Request a Quote",
  adSpend: "Ad spend is paid directly to Meta or Google and is not included in plan prices.",
  notSure: "Not sure which plan fits? Book a free call and we'll recommend one.",
};
