import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  /** Seconds before the animation starts */
  delay?: number;
  /** Distance travelled on the y axis, in px */
  y?: number;
  as?: ElementType;
};

/**
 * Fade-up once when the element scrolls into view.
 * Pure CSS transition (see globals.css) toggled by the shared <RevealObserver> inline script
 * (which may add a class before hydration, hence suppressHydrationWarning). Respects prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, y = 24, as: Tag = "div", style, ...rest }: RevealProps) {
  return (
    <Tag data-reveal="" suppressHydrationWarning style={{ "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px`, ...style } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
