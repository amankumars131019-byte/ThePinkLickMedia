import { showPlaceholders } from "@/lib/env";

export const aboutPage = {
  eyebrow: "About us",
  headline: "We make brands impossible to scroll past.",
  headlineEmphasis: "impossible to scroll past.",
  storyLabel: "Our story",
  story: [
    "ThePinklickMedia started with a simple frustration: most brands post every day and still don't grow. The problem was never effort. It was content that didn't stop the scroll and ads that didn't sell.",
    // [PLACEHOLDER] confirm the countries you actually serve
    "So we built an agency around what actually works: strong hooks, fast production and decisions based on numbers. Today we help brands across the US, UK, UAE and Australia create content that gets watched, shared and bought from.",
  ],
  beliefsLabel: "What we believe",
  beliefs: [
    { title: "Attention is earned in 1.5 seconds.", body: "Every piece of content starts with the hook." },
    { title: "Results beat vanity metrics.", body: "Likes are nice. Leads and sales pay the bills." },
    { title: "Speed is a strategy.", body: "Trends move fast, so we do too." },
    { title: "No black boxes.", body: "You see every plan, every number and every decision." },
  ],
  howLabel: "How we work",
  how: [
    "One dedicated point of contact for your brand",
    "Weekly updates by Loom video or call",
    "Shared content calendar you can review and approve",
    "Monthly report with clear numbers and next steps",
    "Overnight delivery thanks to our India-based team",
  ],
  cta: {
    headline: "Let's build something worth watching.",
    headlineEmphasis: "worth watching.",
    button: "Book a Free Call",
  },
};

/**
 * Founder block. Hidden until you fill in real details and set `ready: true`.
 * [PLACEHOLDER] name, bio and photo (/public/team/founder.jpg).
 */
const founderData = {
  ready: false,
  label: "Founder",
  name: "[Your name]",
  role: "Founder & Creative Director",
  bio: "[2–3 lines: your background in design, video and AI content, and why you started the agency.]",
  photo: { src: "/placeholders/founder.jpg", alt: "Portrait of the founder", width: 800, height: 1000 },
};

export const founder = founderData.ready || showPlaceholders ? founderData : null;
