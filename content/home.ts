/** Home page copy (sections whose content isn't in another data file). */
export const hero = {
  eyebrow: "Content that converts",
  headline: "We don't chase likes. We get you customers.",
  headlineEmphasis: "customers.",
  subtext: "Social content, short-form video and paid ads for brands that want growth they can measure.",
  primaryCta: "Book a Free Call",
  secondaryCta: "See Our Work",
};

/** Images for the two-row work tile marquee. [PLACEHOLDER] swap for reels thumbnails, ad creatives, AI shots, mockups. */
export const workTiles = {
  rowOne: [
    { src: "/placeholders/tile-1.jpg", alt: "Reel thumbnail", width: 800, height: 600 },
    { src: "/placeholders/tile-2.jpg", alt: "Ad creative", width: 600, height: 600 },
    { src: "/placeholders/tile-3.jpg", alt: "AI product shot", width: 800, height: 600 },
    { src: "/placeholders/tile-4.jpg", alt: "Brand mockup", width: 640, height: 600 },
    { src: "/placeholders/tile-5.jpg", alt: "Reel thumbnail", width: 800, height: 600 },
  ],
  rowTwo: [
    { src: "/placeholders/tile-6.jpg", alt: "Carousel design", width: 800, height: 600 },
    { src: "/placeholders/tile-7.jpg", alt: "AI video ad frame", width: 640, height: 600 },
    { src: "/placeholders/tile-8.jpg", alt: "Website mockup", width: 800, height: 600 },
    { src: "/placeholders/tile-9.jpg", alt: "Ad creative", width: 600, height: 600 },
    { src: "/placeholders/tile-10.jpg", alt: "Brand mockup", width: 800, height: 600 },
  ],
};

export const whoWeAre = {
  label: "Who we are",
  paragraphs: [
    "ThePinklickMedia is a content and growth agency for brands that are tired of posting without results. We plan, create and run the content and ads that turn your audience into paying customers.",
    "We combine sharp creative strategy with AI-powered production, so you get more content, faster, at a fraction of what an in-house team costs. And with our team working across time zones, your content is ready while you sleep.",
  ],
};

export const showreelBand = {
  marquee: "Watch our reel",
  button: "Play reel",
};

export const servicesSection = {
  label: "Services",
  heading: "Everything you need to grow online",
};

export const processSection = {
  label: "Process",
  heading: "From idea to impact in 3 steps",
  steps: [
    {
      title: "Discover",
      icon: "search",
      body: "We learn your brand, audience and goals, then audit what's working and what isn't.",
    },
    {
      title: "Create",
      icon: "create",
      body: "We build a content and ad plan, then produce scroll-stopping content every week.",
    },
    {
      title: "Scale",
      icon: "scale",
      body: "We track the numbers, double down on what works and grow your results month after month.",
    },
  ] as const,
};

export const insightsSection = {
  label: "Insights",
  heading: "Ideas, insights & playbooks",
  intro: "Practical marketing advice from the people who make the content.",
  cta: "Read the Blog",
};

export const finalCta = {
  headline: "Your brand deserves more attention. Let's get it.",
  headlineEmphasis: "Let's get it.",
  subtext: "Book a free 20-minute call. We'll review your content and show you 3 quick wins, no strings attached.",
  cta: "Book a Free Call",
};

export const whyUs = [
  { title: "Creative that stops the scroll.", body: "Hooks, edits and visuals built for how people actually watch." },
  { title: "AI-powered speed.", body: "We produce more content, faster, without dropping quality." },
  { title: "Overnight turnaround.", body: "Our team works while you sleep, so your content is ready by morning." },
];
