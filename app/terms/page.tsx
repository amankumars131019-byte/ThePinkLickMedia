import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { legalUpdated, terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: "Terms of use for the ThePinklickMedia website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage title="Terms" sections={terms} updated={legalUpdated} />;
}
