import { BookCallButton } from "@/components/layout/Booking";
import { LiquidGradient } from "@/components/motion/LiquidGradient";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { finalCta } from "@/content/home";

/** Dark closing band with a animated liquid brand gradient. */
export function FinalCta({
  headline = finalCta.headline,
  emphasis = finalCta.headlineEmphasis,
  subtext = finalCta.subtext,
  cta = finalCta.cta,
}: {
  headline?: string;
  emphasis?: string;
  subtext?: string;
  cta?: string;
}) {
  return (
    <section id="book-call" className="relative overflow-hidden bg-ink-black py-section-md text-pure-white md:py-[160px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--color-hot-pink)_22%,transparent)_0%,transparent_65%)]"
      />
      <LiquidGradient speed={1.2} />
      <div aria-hidden="true" className="absolute inset-0 bg-ink-black/35" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,color-mix(in_srgb,var(--color-ink-black)_70%,transparent)_0%,transparent_100%)]" />
      <div className="container-site relative flex flex-col items-center text-center">
        <TextReveal text={headline} emphasis={emphasis} className="type-display-xl max-w-[18ch] text-balance" />
        {subtext && (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-body-md text-dark-muted md:text-[1.25rem] md:leading-[1.6]">{subtext}</p>
          </Reveal>
        )}
        <Reveal delay={0.3} className="mt-10">
          <BookCallButton size="lg">{cta}</BookCallButton>
        </Reveal>
      </div>
    </section>
  );
}
