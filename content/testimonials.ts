import type { Testimonial } from "./types";
import { showPlaceholders } from "@/lib/env";

export const reviewsSection = {
  label: "Reviews",
  heading: "Hear from our clients",
};

/**
 * Real client quotes only, with permission, name and business.
 * The Reviews section is hidden while this list is empty.
 * The entries in `placeholderTestimonials` are ONLY shown when NEXT_PUBLIC_SHOW_PLACEHOLDERS=true (local preview).
 */
export const realTestimonials: Testimonial[] = [];

const placeholderTestimonials: Testimonial[] = [
  {
    quote: "[PLACEHOLDER] A real quote from a happy client about the results you delivered goes here.",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
    rating: 5,
  },
  {
    quote: "[PLACEHOLDER] A second real quote. Keep it short and specific: what changed, and how fast.",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
    rating: 5,
  },
  {
    quote: "[PLACEHOLDER] A third real quote. Mention the team, the speed or the numbers.",
    name: "[Client name]",
    role: "[Role]",
    company: "[Company]",
    rating: 5,
  },
];

export const testimonials: Testimonial[] =
  realTestimonials.length > 0 ? realTestimonials : showPlaceholders ? placeholderTestimonials : [];
