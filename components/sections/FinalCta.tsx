import { BookCallButton } from "@/components/layout/Booking";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { finalCta } from "@/content/home";

/** Dark closing band with a slowly drifting pink radial glow. */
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
        className="animate-glow-drift absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--color-hot-pink)_22%,transparent)_0%,transparent_65%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="animate-glow-drift-alt absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,color-mix(in_srgb,var(--color-deep-magenta)_18%,transparent)_0%,transparent_45%)] will-change-transform"
      />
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
