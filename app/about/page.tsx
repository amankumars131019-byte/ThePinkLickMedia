import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Stats } from "@/components/sections/Stats";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutPage, founder } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About ThePinklickMedia",
  description: "A content and growth agency that makes brands impossible to scroll past.",
  path: "/about",
  absoluteTitle: true,
});

export default function AboutPage() {
  return (
    <>
      <PageHero label={aboutPage.eyebrow} headline={aboutPage.headline} emphasis={aboutPage.headlineEmphasis} />

      {/* Our story */}
      <section aria-labelledby="story" className="bg-warm-off-white py-section-sm md:py-section-lg">
        <div className="container-site grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel tone="plain">
              <span id="story">{aboutPage.storyLabel}</span>
            </SectionLabel>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-8">
            {aboutPage.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={`text-[1.125rem] leading-[1.6] tracking-[-0.2px] md:text-body-lg ${i > 0 ? "text-muted-grey" : ""}`}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className="border-t border-light-outline bg-warm-off-white py-section-sm md:py-section-lg">
        <div className="container-site">
          <SectionHeading label={aboutPage.beliefsLabel} heading="Four rules we don't break" />
          <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
            {aboutPage.beliefs.map((b, i) => (
              <Reveal as="li" key={b.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-xl border border-light-outline bg-pure-white p-6 md:p-8">
                  <p className="type-mono-label text-deep-magenta">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="type-headline-md mt-6">{b.title}</h3>
                  <p className="mt-3 text-body-md text-muted-grey">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* How we work (dark band) */}
      <section aria-labelledby="how" className="bg-ink-black py-section-sm text-pure-white md:py-section-lg">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="how" tone="dark" label={aboutPage.howLabel} heading="Clear, fast and in your inbox by morning" />
          </div>
          <ul className="flex flex-col lg:col-span-6 lg:col-start-7">
            {aboutPage.how.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 0.05}>
                <div className="flex items-center gap-4 border-b border-glass-border py-5 text-body-md md:text-[1.125rem]">
                  <Check className="size-5 shrink-0 text-hot-pink" aria-hidden="true" />
                  {item}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder: hidden until real details are added in content/about.ts */}
      {founder && (
        <section aria-labelledby="founder" className="bg-warm-off-white py-section-sm md:py-section-lg">
          <div className="container-site grid items-center gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-light-outline bg-soft-blush">
                <Image src={founder.photo.src} alt={founder.photo.alt} fill sizes="(min-width: 768px) 500px, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <div className="md:col-span-6 md:col-start-7">
              <SectionLabel>{founder.label}</SectionLabel>
              <h2 id="founder" className="type-display-lg mt-6">
                {founder.name}
              </h2>
              <p className="type-mono-label mt-3 text-deep-magenta">{founder.role}</p>
              <p className="mt-6 text-[1.125rem] leading-[1.6] text-muted-grey md:text-body-lg">{founder.bio}</p>
            </div>
          </div>
        </section>
      )}

      <Process bordered />
      <Reviews />
      <Stats />
      <FinalCta headline={aboutPage.cta.headline} emphasis={aboutPage.cta.headlineEmphasis} subtext="" cta={aboutPage.cta.button} />
    </>
  );
}
