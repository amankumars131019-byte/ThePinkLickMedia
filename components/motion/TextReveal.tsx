import { Fragment, type CSSProperties, type ElementType } from "react";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  text: string;
  /** Substring of `text` rendered in pink italic serif (e.g. "customers.") */
  emphasis?: string;
  as?: ElementType;
  className?: string;
  emphasisClassName?: string;
  /** "load": animate immediately (above the fold). "inView": animate when scrolled into view. */
  trigger?: "load" | "inView";
  /** Seconds before the first word starts */
  delay?: number;
  id?: string;
};

/**
 * Word-by-word headline reveal: blur(6px) → 0, y 14 → 0, opacity 0 → 1,
 * 600ms ease-out with a 60ms stagger, once (values from the design system).
 * Pure CSS: "load" uses a keyframe animation, "inView" a transition toggled by <RevealObserver>.
 */
export function TextReveal({
  text,
  emphasis,
  as: Tag = "h2",
  className,
  emphasisClassName = "italic text-hot-pink",
  trigger = "inView",
  delay = 0,
  id,
}: TextRevealProps) {
  const idx = emphasis ? text.lastIndexOf(emphasis) : -1;
  const parts =
    idx >= 0 && emphasis
      ? [
          { text: text.slice(0, idx), em: false },
          { text: emphasis, em: true },
          { text: text.slice(idx + emphasis.length), em: false },
        ]
      : [{ text, em: false }];

  let i = 0;
  const words = parts.flatMap((part) =>
    part.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, em: part.em, i: i++ })),
  );

  const load = trigger === "load";

  return (
    <Tag
      id={id}
      className={className}
      data-reveal-words={load ? undefined : ""}
      suppressHydrationWarning
      style={load ? undefined : ({ "--reveal-delay": `${delay}s` } as CSSProperties)}
    >
      {words.map(({ word, em, i }) => (
        <Fragment key={i}>
          <span
            className={cn(load ? "animate-word-reveal inline-block" : "rw", em && emphasisClassName)}
            style={(load ? { animationDelay: `${delay + i * 0.06}s` } : { "--i": i }) as CSSProperties}
          >
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
