import type { Service } from "./types";

/** Services. Order here = order on the site. Copy from "ThePinklickMedia website copy". */
export const servicesPage = {
  label: "Services",
  heading: "Everything you need to grow online",
  headingEmphasis: "grow online",
  intro:
    "Pick one service or let us run your whole content engine. Every plan starts with strategy and ends with numbers.",
};

export const services: Service[] = [
  {
    slug: "social-media-management",
    name: "Social Media Management",
    shortName: "Social Media",
    category: "Organic growth",
    icon: "social",
    headline: "Show up every day, without lifting a finger.",
    headlineEmphasis: "without lifting a finger.",
    intro:
      "We plan, create, post and manage your Instagram, LinkedIn, Facebook and TikTok, so your brand stays active and on-message.",
    included: [
      "Monthly content calendar",
      "Post and carousel design",
      "Captions and hashtags",
      "Scheduling",
      "Community management",
      "Monthly report",
    ],
    forWho: "Brands that know they should post more but don't have the time or team.",
    cta: "Get a Content Plan",
    preview: {
      src: "/placeholders/service-social.jpg",
      alt: "Social media content grid preview",
      width: 800,
      height: 1000,
    },
    seo: {
      title: "Social Media Management",
      description:
        "We plan, create, post and manage your Instagram, LinkedIn, Facebook and TikTok so your brand stays active and on-message.",
    },
  },
  {
    slug: "short-form-video-reels",
    name: "Short-Form Video & Reels",
    shortName: "Reels",
    category: "Short-form video",
    icon: "video",
    headline: "Reels that people actually watch to the end.",
    headlineEmphasis: "watch to the end.",
    intro:
      "Hook-first scripts, sharp edits and trend-aware formats built for Reels, TikTok and YouTube Shorts.",
    included: [
      "Concepts and scripts",
      "Editing from your footage",
      "AI-generated b-roll and visuals",
      "Captions and sound design",
      "Thumbnails",
    ],
    forWho: "Brands that want reach, and founders ready to become the face of their business.",
    cta: "Start Making Reels",
    preview: {
      src: "/placeholders/service-reels.jpg",
      alt: "Vertical reel frame preview",
      width: 800,
      height: 1000,
    },
    seo: {
      title: "Short-Form Video & Reels",
      description:
        "Hook-first scripts, sharp edits and trend-aware Reels, TikTok and YouTube Shorts that people watch to the end.",
    },
  },
  {
    slug: "paid-ads",
    name: "Paid Ads (Meta & Google)",
    shortName: "Paid Ads",
    category: "Paid acquisition",
    icon: "ads",
    headline: "Ads that pay for themselves.",
    headlineEmphasis: "pay for themselves.",
    intro:
      "We write, design and manage ad campaigns that bring leads and sales, then optimise every week to lower your cost per result.",
    included: [
      "Ad strategy",
      "Creative and copy",
      "Campaign setup",
      "Pixel and tracking",
      "A/B testing",
      "Weekly optimisation",
      "Reporting",
    ],
    forWho: "Businesses ready to spend on ads and want every dollar to count.",
    cta: "Get an Ads Audit",
    preview: {
      src: "/placeholders/service-ads.jpg",
      alt: "Paid ad creative preview",
      width: 800,
      height: 1000,
    },
    seo: {
      title: "Paid Ads (Meta & Google)",
      description:
        "Meta and Google ad campaigns that bring leads and sales, optimised every week to lower your cost per result.",
    },
  },
  {
    slug: "branding-identity",
    name: "Branding & Identity",
    shortName: "Branding",
    category: "Visual systems",
    icon: "branding",
    headline: "Look like the brand you're becoming.",
    headlineEmphasis: "you're becoming.",
    intro:
      "Logos, colours, type and guidelines that make your business look premium everywhere it shows up.",
    included: [
      "Brand strategy",
      "Logo design",
      "Colour and typography",
      "Brand guidelines",
      "Social templates",
      "Packaging and print files",
    ],
    forWho: "New brands launching, or growing brands that have outgrown their look.",
    cta: "Start Your Brand",
    preview: {
      src: "/placeholders/service-branding.jpg",
      alt: "Brand identity system preview",
      width: 800,
      height: 1000,
    },
    seo: {
      title: "Branding & Identity",
      description:
        "Logos, colours, type and brand guidelines that make your business look premium everywhere it shows up.",
    },
  },
  {
    slug: "ai-content-influencers",
    name: "AI Content & AI Influencers",
    shortName: "AI Content",
    category: "Next-gen creative",
    icon: "ai",
    headline: "Studio-quality content, without the studio.",
    headlineEmphasis: "without the studio.",
    intro:
      "AI product shoots, AI video ads and custom AI brand ambassadors that create content for you, every day, at a fraction of the cost.",
    included: [
      "AI product photography",
      "AI video ads",
      "Custom AI influencer or brand character",
      "Consistent character content",
      "Usage-ready files",
    ],
    forWho: "D2C and e-commerce brands that need a lot of visuals fast.",
    cta: "See What AI Can Do",
    preview: {
      src: "/placeholders/service-ai.jpg",
      alt: "AI product shoot preview",
      width: 800,
      height: 1000,
    },
    seo: {
      title: "AI Content & AI Influencers",
      description:
        "AI product shoots, AI video ads and custom AI brand ambassadors: studio-quality content without the studio.",
    },
  },
  {
    slug: "website-design",
    name: "Website Design",
    shortName: "Website",
    category: "Digital flagships",
    icon: "website",
    headline: "A website that turns visitors into customers.",
    headlineEmphasis: "into customers.",
    intro: "Fast, modern, mobile-first websites and landing pages designed to convert your traffic.",
    included: [
      "UX and design",
      "Development (Framer, Webflow or Next.js)",
      "Copywriting",
      "SEO basics",
      "Speed optimisation",
      "Launch support",
    ],
    forWho: "Brands whose website looks outdated or doesn't bring in leads.",
    cta: "Plan My Website",
    preview: {
      src: "/placeholders/service-website.jpg",
      alt: "Website design preview",
      width: 800,
      height: 1000,
    },
    seo: {
      title: "Website Design",
      description:
        "Fast, modern, mobile-first websites and landing pages designed to turn your traffic into customers.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
