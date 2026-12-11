import type { ImageAsset } from "./types";

/** Global brand details. Edit here; used across the site, SEO and JSON-LD. */
export const site = {
  name: "ThePinklickMedia",
  legalName: "ThePinklickMedia",
  tagline: "Content that converts.",
  oneLiner:
    "ThePinklickMedia creates social content, short-form video and paid ads that turn attention into customers.",
  email: "hello@thepinklickmedia.com",
  /** Studio location, used in JSON-LD (LocalBusiness). [PLACEHOLDER] confirm before launch. */
  address: {
    locality: "Mumbai",
    region: "Maharashtra",
    country: "IN",
    countryName: "India",
  },
  /** IANA time zone for the live clock in the hero */
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Australia"],
  socials: [
    // [PLACEHOLDER] replace with your real profile URLs
    { label: "Instagram", href: "https://www.instagram.com/thepinklickmedia", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/thepinklickmedia", icon: "linkedin" },
    { label: "YouTube", href: "https://www.youtube.com/@thepinklickmedia", icon: "youtube" },
    { label: "Behance", href: "https://www.behance.net/thepinklickmedia", icon: "behance" },
  ] as const,
  /** Showreel. Set `src` to an .mp4 in /public/video or a CDN URL. Empty = the play button links to /work. */
  showreel: {
    src: "",
    poster: {
      src: "/placeholders/showreel-poster.jpg",
      alt: "ThePinklickMedia showreel",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  /** Looping liquid-gradient video behind the hero and the closing CTA. Portrait is used on portrait screens. */
  backgroundVideo: {
    landscape: { webm: "/video/hero-gradient-landscape.webm", mp4: "/video/hero-gradient-landscape.mp4", poster: "/video/hero-gradient-landscape.jpg" },
    portrait: { webm: "/video/hero-gradient-portrait.webm", mp4: "/video/hero-gradient-portrait.mp4", poster: "/video/hero-gradient-portrait.jpg" },
  },
};

export const mainNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const companyNav = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
