import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { caseStudies, workPage } from "@/content/case-studies";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work — Reels, Ads & Brand Projects",
  description: "See the reels, ad campaigns and brand projects we've built for growing brands.",
  path: "/work",
  absoluteTitle: true,
});

export default function WorkPage() {
  const hasConcepts = caseStudies.some((c) => c.kind === "Concept");
  return (
    <>
      <PageHero label={workPage.label} headline={workPage.heading} emphasis={workPage.headingEmphasis} intro={workPage.intro} />
      <section aria-label="Projects" className="bg-warm-off-white py-section-sm md:py-section-lg">
        <div className="container-site">
          <WorkGrid studies={caseStudies} />
          {hasConcepts && (
            <p className="mt-12 max-w-2xl font-mono text-mono-sm text-muted-grey">
              Projects tagged “Concept” are speculative work made to show our approach. They were not commissioned by, and are not
              affiliated with, any real brand.
            </p>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
