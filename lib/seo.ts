import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteUrl } from "./env";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given (no " | ThePinklickMedia" suffix) */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
};

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path, absoluteTitle, type = "website", publishedTime }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: fullTitle,
      description,
      url: `${siteUrl}${path}`,
      siteName: site.name,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

/** Organization + LocalBusiness structured data (JSON-LD). */
export function organizationJsonLd() {
  const org = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    email: site.email,
    description: site.oneLiner,
    sameAs: site.socials.map((s) => s.href),
  };
  const business = {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#business`,
    name: site.name,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    email: site.email,
    description: site.oneLiner,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: site.areaServed.map((name) => ({ "@type": "Country", name })),
    parentOrganization: { "@id": `${siteUrl}/#organization` },
  };
  return { "@context": "https://schema.org", "@graph": [org, business] };
}

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
