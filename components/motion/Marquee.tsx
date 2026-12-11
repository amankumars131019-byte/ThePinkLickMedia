import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  direction?: "left" | "right";
  /** Seconds for one full loop */
  duration?: number;
  className?: string;
  trackClassName?: string;
  pauseOnHover?: boolean;
  /** Accessible label for the region (content is duplicated for the loop and hidden from AT) */
  label?: string;
};

/**
 * Infinite horizontal marquee. Pure CSS (GPU transform), pauses on hover,
 * stops for prefers-reduced-motion. Content is rendered twice for a seamless loop;
 * the copy is hidden from assistive tech.
 */
export function Marquee({
  children,
  direction = "left",
  duration = 32,
  className,
  trackClassName,
  pauseOnHover = true,
  label,
}: MarqueeProps) {
  return (
    <div
      className={cn("overflow-hidden", pauseOnHover && "marquee", className)}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      <div
        className={cn(
          "marquee-track flex w-max will-change-transform",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right",
        )}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div className={cn("flex shrink-0", trackClassName)}>{children}</div>
        <div className={cn("flex shrink-0", trackClassName)} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
