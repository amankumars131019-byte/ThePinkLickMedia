import { BookCallButton } from "@/components/layout/Booking";
import { GradientVideo } from "@/components/motion/GradientVideo";
import { HeroGhost } from "@/components/motion/HeroGhost";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { LiveClock } from "./LiveClock";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink-black pt-32 pb-8 text-pure-white md:min-h-[max(100svh,1024px)] md:pt-40 md:pb-10">
      {/* Static glow shows until the background video has loaded */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,color-mix(in_srgb,var(--color-hot-pink)_22%,transparent)_0%,transparent_60%)]"
      />
      <GradientVideo />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,color-mix(in_srgb,var(--color-ink-black)_70%,transparent)_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black/35 via-ink-black/20 to-ink-black" aria-hidden="true" />
      <HeroGhost />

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
