/** Shared content types. Edit the data files in /content; components read from them. */

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ServiceIcon = "social" | "video" | "ads" | "branding" | "ai" | "website";

export type Service = {
  slug: string;
  /** Short name used in lists, nav and chips */
  name: string;
  /** Chip label used in the contact form */
  shortName: string;
  /** Small mono category line on cards, e.g. "Organic growth" */
  category: string;
  icon: ServiceIcon;
  /** Page headline. `headlineEmphasis` (if present inside the headline) is set in pink italic. */
  headline: string;
  headlineEmphasis?: string;
  intro: string;
  included: string[];
  forWho: string;
  cta: string;
  /** Preview image shown next to the cursor in the home services list */
  preview: ImageAsset;
  seo: { title: string; description: string };
};

export type WorkCategory = "Reels" | "Ads" | "Branding" | "AI Content" | "Websites";

export type CaseStudyResult = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  /** "Concept" for speculative work, "Client" for paid work */
  kind: "Concept" | "Client";
  brand: string;
  /** e.g. "Launch reels for a skincare brand" */
  title: string;
  /** Hero headline; `headlineEmphasis` is set in pink italic */
  headline: string;
  headlineEmphasis?: string;
  summary: string;
  industry: string;
  country: string;
  services: string[];
  categories: WorkCategory[];
  timeline?: string;
  challenge: string;
  whatWeDid: string[];
  /** Only real, verified numbers. Leave empty for concept work: the block is hidden. */
  results: CaseStudyResult[];
  /** Optional one-line result shown on cards, e.g. "+212% engagement". Real numbers only. */
  resultLine?: string;
  quote?: { text: string; name: string; role: string; company: string };
  cover: ImageAsset;
  gallery: ImageAsset[];
  featured?: boolean;
};

export type PricingPlan = {
  id: string;
  name: string;
  priceUSD: number;
  bestFor: string;
  features: string[];
  cta: string;
  /** "book" opens the Calendly popup, otherwise a URL */
  ctaAction: "book" | "contact";
  popular?: boolean;
};

export type Faq = { question: string; answer: string };

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: ImageAsset;
  rating?: number;
};

export type Stat = { value: number; suffix?: string; label: string; display?: string };

export type ClientLogo = { name: string; logo?: ImageAsset; url?: string };
