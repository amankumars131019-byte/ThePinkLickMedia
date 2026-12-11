import type { CaseStudy, WorkCategory } from "./types";

/**
 * Case studies.
 * Until you have paid clients these are CONCEPT projects (fictional brands),
 * labelled "Concept" on the site. Never claim results for work a brand didn't hire you for:
 * keep `results` empty for concepts. When you add real client work, set kind: "Client",
 * fill in `results` with verified numbers and add a `quote` (with permission).
 * All images are [PLACEHOLDER]s in /public/placeholders — replace with real work.
 */
export const workPage = {
  label: "Work",
  heading: "Selected work",
  headingEmphasis: "work",
  intro: "Campaigns, content and brands built to perform.",
  filters: ["All", "Reels", "Ads", "Branding", "AI Content", "Websites"] as const satisfies readonly ("All" | WorkCategory)[],
};

export const featuredWorkSection = {
  label: "Featured work",
  heading: "Work that stops the scroll",
  intro: "A look at the campaigns, content and brands we've built.",
  cta: "View All Work",
};

const img = (name: string, alt: string, width = 1200, height = 900) => ({
  src: `/placeholders/${name}.jpg`,
  alt,
  width,
  height,
});

export const caseStudies: CaseStudy[] = [
  {
    slug: "halo-hue-skincare-launch-reels",
    kind: "Concept",
    brand: "Halo & Hue",
    title: "Launch reels for a skincare brand",
    headline: "Launch reels that make a new serum impossible to scroll past.",
    headlineEmphasis: "impossible to scroll past.",
    summary: "A hook-first Reels and UGC launch system for a clean skincare brand entering the US market.",
    industry: "Skincare",
    country: "United States",
    services: ["Short-Form Video & Reels", "Paid Ads", "AI Content"],
    categories: ["Reels", "Ads", "AI Content"],
    timeline: "4-week launch sprint",
    challenge:
      "A new clean-skincare brand had a strong product and polished studio photos, but nothing that stopped the scroll. Its launch content looked like every other serum ad, and its first test ads were burning budget in the first three seconds.",
    whatWeDid: [
      "Mapped the three questions buyers ask before trying a new serum and turned each one into a hook.",
      "Scripted 12 reels mixing founder talking-heads, texture close-ups and creator-style reviews.",
      "Produced AI-generated b-roll and product shots to fill the feed without another studio day.",
      "Cut every reel into 3 hook variants for paid testing on Meta.",
      "Built a launch-week posting plan across Instagram and TikTok.",
    ],
    results: [],
    cover: img("work-skincare", "Concept: skincare launch reel frames on a pink backdrop", 1200, 1500),
    gallery: [
      img("work-skincare-2", "Concept: creator-style skincare review frame"),
      img("work-skincare-3", "Concept: serum texture close-up ad creative"),
    ],
    featured: true,
  },
  {
    slug: "dune-key-realty-listing-videos",
    kind: "Concept",
    brand: "Dune Key Realty",
    title: "Listing videos for a real estate agency",
    headline: "Listing videos that sell the lifestyle, not just the floor plan.",
    headlineEmphasis: "not just the floor plan.",
    summary: "Vertical property tours and agent-led reels for a Dubai real estate agency.",
    industry: "Real estate",
    country: "United Arab Emirates",
    services: ["Short-Form Video & Reels", "Social Media Management"],
    categories: ["Reels"],
    timeline: "Monthly retainer",
    challenge:
      "A boutique Dubai agency was posting static listing photos that looked identical to every competitor's. Agents were getting views from other agents, not from buyers.",
    whatWeDid: [
      "Created a repeatable 30-second listing-tour format with a hook in the first shot.",
      "Turned agents into on-camera hosts with simple phone-filming guides.",
      "Added captions, area guides and price-range overlays for silent viewing.",
      "Planned a weekly mix of tours, market updates and neighbourhood stories.",
    ],
    results: [],
    cover: img("work-realestate", "Concept: luxury apartment listing video frame", 1200, 900),
    gallery: [
      img("work-realestate-2", "Concept: agent-hosted property tour reel"),
      img("work-realestate-3", "Concept: neighbourhood guide carousel"),
    ],
    featured: true,
  },
  {
    slug: "little-ember-cafe-weekend-promo",
    kind: "Concept",
    brand: "Little Ember Café",
    title: "Weekend promo campaign for a cafe",
    headline: "A weekend campaign that fills tables before Saturday.",
    headlineEmphasis: "before Saturday.",
    summary: "A local Meta Ads and Reels campaign to drive weekend brunch bookings for a UK cafe.",
    industry: "Food & beverage",
    country: "United Kingdom",
    services: ["Paid Ads", "Short-Form Video & Reels", "Social Media Management"],
    categories: ["Ads", "Reels"],
    timeline: "6-week campaign",
    challenge:
      "A neighbourhood cafe was busy on weekdays but half-empty at weekends. Its Instagram had loyal followers but rarely reached anyone new nearby.",
    whatWeDid: [
      "Built a Thursday-to-Saturday ad flight targeting people within 5 km.",
      "Shot a 'brunch in 15 seconds' reel series on a phone with the cafe team.",
      "Designed a simple booking landing page with a clear weekend offer.",
      "Set up tracking so every booking could be traced back to an ad.",
    ],
    results: [],
    cover: img("work-cafe", "Concept: brunch table flat-lay for a cafe ad", 1200, 1500),
    gallery: [
      img("work-cafe-2", "Concept: weekend offer story ad"),
      img("work-cafe-3", "Concept: cafe reel cover frames"),
    ],
    featured: true,
  },
  {
    slug: "ridgeline-roasters-ai-product-shoot",
    kind: "Concept",
    brand: "Ridgeline Roasters",
    title: "AI product shoot for a D2C coffee brand",
    headline: "A month of product visuals, without booking a studio.",
    headlineEmphasis: "without booking a studio.",
    summary: "AI product photography and short AI video ads for a direct-to-consumer coffee brand.",
    industry: "D2C coffee",
    country: "Australia",
    services: ["AI Content & AI Influencers", "Paid Ads"],
    categories: ["AI Content", "Ads"],
    timeline: "2-week sprint",
    challenge:
      "A growing coffee brand needed fresh visuals for every new blend and season, but a studio shoot every month wasn't affordable. Its ads were reusing the same three photos.",
    whatWeDid: [
      "Trained a consistent product look so every bag matches across scenes.",
      "Generated 40+ seasonal scenes: kitchen counters, campsites, desks and gifting.",
      "Turned the best stills into short AI video ads for Reels and Stories.",
      "Delivered usage-ready files sized for ads, the website and marketplaces.",
    ],
    results: [],
    cover: img("work-coffee", "Concept: AI-generated coffee bag product shot", 1200, 900),
    gallery: [
      img("work-coffee-2", "Concept: AI coffee scene on a kitchen counter"),
      img("work-coffee-3", "Concept: AI seasonal gifting product shot"),
    ],
    featured: true,
  },
  {
    slug: "brightside-dental-rebrand",
    kind: "Concept",
    brand: "Brightside Dental",
    title: "Full rebrand for a local clinic",
    headline: "A clinic rebrand that feels as calm as the visit should be.",
    headlineEmphasis: "as calm as the visit should be.",
    summary: "A full identity, website and social template system for a family dental clinic.",
    industry: "Healthcare",
    country: "United States",
    services: ["Branding & Identity", "Website Design", "Social Media Management"],
    categories: ["Branding", "Websites"],
    timeline: "6-week rebrand",
    challenge:
      "A family dental clinic looked dated and clinical online. New patients were comparing it with modern practices nearby and booking elsewhere.",
    whatWeDid: [
      "Ran a short brand workshop to define tone: warm, calm and straightforward.",
      "Designed a new logo, colour palette and type system.",
      "Built a mobile-first website with online booking front and centre.",
      "Created social templates so the front-desk team can post in minutes.",
    ],
    results: [],
    cover: img("work-clinic", "Concept: dental clinic brand identity mockup", 1200, 1500),
    gallery: [
      img("work-clinic-2", "Concept: clinic website on mobile"),
      img("work-clinic-3", "Concept: clinic social media templates"),
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
