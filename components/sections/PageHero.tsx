import type { ReactNode } from "react";
import { TextReveal } from "@/components/motion/TextReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/** Inner-page hero: dark (design default) or light (contact page). */
export function PageHero({
  label,
  headline,
  emphasis,
  intro,
  aside,
  children,
  tone = "dark",
  size = "xl",
}: {
  label: string;
  headline: string;
  emphasis?: string;
  intro?: string;
  aside?: ReactNode;
  children?: ReactNode;
  tone?: "dark" | "light";
  size?: "xl" | "lg";
}) {
  const dark = tone === "dark";
  return (
    <section className={cn(dark ? "bg-ink-black text-pure-white" : "bg-warm-off-white text-ink-black", "pt-32 pb-section-sm md:pt-40 md:pb-section-md")}>
      <div className="container-site">
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-4">
          <SectionLabel tone={dark ? "dark" : "light"}>{label}</SectionLabel>
          {aside}
        </div>
        <TextReveal
          as="h1"
          trigger="load"
          delay={0.1}
          text={headline}
          emphasis={emphasis}
          emphasisClassName={cn("italic", dark ? "text-hot-pink" : "text-deep-magenta")}
          className={cn(size === "xl" ? "type-display-xl" : "type-display-lg", "mt-8 max-w-[18ch] text-balance")}
        />
        {intro && (
          <p
            className={cn(
              "animate-fade-up mt-6 max-w-2xl text-[1.125rem] leading-[1.6] [animation-delay:200ms] md:text-body-lg",
              dark ? "text-dark-muted" : "text-muted-grey",
            )}
          >
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
