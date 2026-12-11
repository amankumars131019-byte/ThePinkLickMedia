import { cn } from "@/lib/utils";

/** Mono uppercase pill with a pink dot, e.g. "● OUR CLIENTS". */
export function SectionLabel({
  children,
  tone = "light",
  className,
  dot = true,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark" | "plain";
  className?: string;
  dot?: boolean;
}) {
  if (tone === "plain") {
    return <p className={cn("type-mono-label text-deep-magenta", className)}>{children}</p>;
  }
  return (
    <p
      className={cn(
        "type-mono-label inline-flex items-center gap-2 rounded-full border px-4 py-1.5",
        tone === "light" ? "border-light-outline bg-pure-white text-ink-black" : "border-pure-white/15 bg-pure-white/10 text-pure-white",
        className,
      )}
    >
      {dot && <span className="size-2 rounded-full bg-hot-pink" aria-hidden="true" />}
      {children}
    </p>
  );
}
