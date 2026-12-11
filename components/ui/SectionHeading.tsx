import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";
import { SectionLabel } from "./SectionLabel";

/** Section label pill + serif headline (word reveal) + optional intro and action. */
export function SectionHeading({
  label,
  heading,
  emphasis,
  intro,
  action,
  align = "left",
  tone = "light",
  size = "lg",
  as = "h2",
  className,
  id,
}: {
  label?: string;
  heading: string;
  emphasis?: string;
  intro?: string;
  action?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  size?: "lg" | "xl";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        center && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-5", center ? "items-center" : "items-start", "max-w-4xl")}>
        {label && (
          <Reveal y={12}>
            <SectionLabel tone={tone === "dark" ? "dark" : "light"}>{label}</SectionLabel>
          </Reveal>
        )}
        <TextReveal
          as={as}
          id={id}
          text={heading}
          emphasis={emphasis}
          emphasisClassName={cn("italic", tone === "dark" ? "text-hot-pink" : "text-deep-magenta")}
          className={cn(size === "xl" ? "type-display-xl" : "type-display-lg", "text-balance")}
        />
        {intro && (
          <Reveal delay={0.15}>
            <p className={cn("max-w-2xl text-body-md md:text-body-lg", tone === "dark" ? "text-dark-muted" : "text-muted-grey")}>{intro}</p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.2} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
