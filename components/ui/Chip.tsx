import { cn } from "@/lib/utils";

/** Small mono tag chip used on cards and service rows. */
export function Chip({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "muted" | "dark" | "blush";
  className?: string;
}) {
  const tones = {
    light: "border-light-outline bg-warm-off-white text-ink-black",
    muted: "border-light-outline bg-pure-white text-muted-grey",
    dark: "border-pure-white/20 text-pure-white",
    blush: "border-transparent bg-soft-blush text-ink-black",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-mono-sm font-bold tracking-[0.8px]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
