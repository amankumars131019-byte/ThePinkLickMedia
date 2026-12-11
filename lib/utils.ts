import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know our custom theme tokens, otherwise it treats
 * e.g. `text-label-lg` (font size) and `text-ink-black` (color) as conflicts.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["title-lg", "body-lg", "body-md", "body-sm", "label-lg", "mono-label", "mono-sm"] }],
      shadow: [{ shadow: ["nav", "glow", "glow-lg", "glow-ring", "popular", "card-hover", "card-hover-dark", "video", "whatsapp"] }],
    },
  },
});

/** Merge Tailwind class names, resolving conflicts (last one wins). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a USD amount without decimals, e.g. 1499 → "$1,499". */
export function formatUSD(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: "short", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-US", { ...opts, timeZone: "UTC" }).format(new Date(iso));
}
