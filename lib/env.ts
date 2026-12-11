/**
 * Public runtime configuration. Values come from environment variables
 * (see .env.example) so they can be changed in Vercel without code edits.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://thepinklickmedia.com").replace(/\/$/, "");

export const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

/** When true, blocks that need real data (reviews, stats, logos, founder) are shown with placeholder content. */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

export function whatsappLink(message = "Hi ThePinklickMedia! I'd like to talk about growing my brand.") {
  if (!whatsappNumber) return "";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
