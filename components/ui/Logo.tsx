import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * ThePinklickMedia logo: pink "P" mark + "inklick / MEDIA" wordmark.
 * [PLACEHOLDER] Recreated from the design. Replace the SVG path with your master logo file when available.
 */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const gid = useId();
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <svg width="24" height="26" viewBox="0 0 24 26" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="24" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--color-soft-blush)" />
            <stop offset="35%" stopColor="var(--color-hot-pink)" />
            <stop offset="100%" stopColor="var(--color-deep-magenta)" />
          </linearGradient>
        </defs>
        <path
          d="M5 24L8.5 4H15.5C19.6 4 22.5 6.6 22.5 10.6C22.5 14.8 19.3 17.5 14.8 17.5H10.3L8.2 21.5L5 24ZM11.8 9.2C13.6 8.2 16.2 8.6 17.5 10C15.9 11.4 13.3 11.6 11.3 10.7L11.8 9.2Z"
          fill={`url(#${gid})`}
        />
      </svg>
      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className={cn("font-sans text-label-lg font-bold tracking-tight", tone === "dark" ? "text-pure-white" : "text-ink-black")}>
          inklick
        </span>
        <span className="font-mono text-[8px] font-bold tracking-[0.28em] text-hot-pink">MEDIA</span>
      </span>
      <span className="sr-only">ThePinklickMedia</span>
    </span>
  );
}
