import Image from "next/image";
import { BookCallButton } from "@/components/layout/Booking";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { LiveClock } from "./LiveClock";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink-black pt-32 pb-8 text-pure-white md:min-h-[max(100svh,1024px)] md:pt-40 md:pb-10">
      {/* [PLACEHOLDER] abstract 3D pink & chrome visual */}
      <Image
        src={site.heroImage.src}
        alt={site.heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="animate-ken-burns object-cover opacity-70 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="animate-glow-drift absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_srgb,var(--color-hot-pink)_20%,transparent)_0%,transparent_55%)] will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black/75 via-ink-black/55 to-ink-black" aria-hidden="true" />

      <div className="container-site relative flex flex-1 flex-col items-start justify-center md:items-center md:text-center">
        <div className="animate-fade-up">
          <SectionLabel tone="dark">{hero.eyebrow}</SectionLabel>
        </div>
        <TextReveal
          as="h1"
          trigger="load"
          delay={0.1}
          text={hero.headline}
          emphasis={hero.headlineEmphasis}
          className="type-display-xl mt-6 max-w-[15ch] text-balance md:mt-8 md:max-w-[16ch]"
        />
        <p className="animate-fade-up mt-6 max-w-xl text-body-md text-dark-muted [animation-delay:500ms] md:text-[1.25rem] md:leading-[1.6]">
          {hero.subtext}
        </p>
        <div className="animate-fade-up mt-8 flex w-full flex-col gap-3 [animation-delay:650ms] sm:w-auto sm:flex-row md:mt-10">
          <BookCallButton size="lg" className="w-full sm:w-auto">
            {hero.primaryCta}
          </BookCallButton>
          <Button href="/work" variant="outline-light" size="lg" className="w-full sm:w-auto">
            {hero.secondaryCta}
          </Button>
        </div>
      </div>

      <div className="container-site relative mt-16">
        <div className="flex items-center justify-between gap-4 border-t border-pure-white/10 pt-6 pr-16 md:pr-0 font-mono text-mono-sm text-dark-muted md:text-mono-label md:tracking-[1px]">
          <LiveClock timeZone={site.timeZone} label={site.timeZoneLabel} />
          <a href={`mailto:${site.email}`} className="truncate hover:text-pure-white">
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
