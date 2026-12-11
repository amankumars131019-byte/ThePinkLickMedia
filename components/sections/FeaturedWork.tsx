import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies, featuredWorkSection } from "@/content/case-studies";
import { CaseStudyCard } from "./CaseStudyCard";

/** Staggered two-column grid of featured case studies. */
export function FeaturedWork() {
  const featured = caseStudies.filter((c) => c.featured).slice(0, 4);
  return (
    <section id="work" className="bg-warm-off-white py-section-sm text-ink-black md:py-section-lg">
      <div className="container-site">
        <SectionHeading
          label={featuredWorkSection.label}
          heading={featuredWorkSection.heading}
          intro={featuredWorkSection.intro}
          action={
            <Button href="/work" variant="dark">
              {featuredWorkSection.cta}
            </Button>
          }
        />
        <div className="mt-12 grid items-start gap-6 md:mt-16 md:grid-cols-2 md:gap-10">
          {featured.map((study, i) => (
            <Reveal key={study.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-12" : undefined}>
              <CaseStudyCard study={study} aspect={i % 3 === 0 ? "portrait" : "landscape"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
