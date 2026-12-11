import type { Metadata } from "next";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Insights } from "@/components/sections/Insights";
import { PricingSection } from "@/components/sections/PricingSection";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { ServicesList } from "@/components/sections/ServicesList";
import { ShowreelBand } from "@/components/sections/ShowreelBand";
import { Stats } from "@/components/sections/Stats";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { WorkMarquee } from "@/components/sections/WorkMarquee";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ThePinklickMedia — Social Media & Content Agency",
  description:
    "Social content, reels and paid ads that turn attention into customers. Fast, AI-powered production for brands worldwide.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkMarquee />
      <ClientLogos />
      <WhoWeAre />
      <ShowreelBand />
      <FeaturedWork />
      <ServicesList />
      <Process />
      <PricingSection />
      <Reviews />
      <Stats />
      <Insights />
      <FaqSection withSchema />
      <FinalCta />
    </>
  );
}
