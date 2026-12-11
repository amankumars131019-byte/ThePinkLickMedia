import { cn } from "@/lib/utils";

type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  tone?: "light" | "dark";
  spacing?: "sm" | "md" | "lg" | "none";
  bordered?: boolean;
  /** Skip the inner 1280px container */
  bleed?: boolean;
  containerClassName?: string;
};

const spacingMap = {
  none: "",
  sm: "py-section-sm",
  md: "py-section-sm md:py-section-md",
  lg: "py-section-sm md:py-section-lg",
};

/** Page band with light (#F9F8F6) or dark (#0B0B0F) surface and the 1280px container. */
export function Section({
  tone = "light",
  spacing = "lg",
  bordered,
  bleed,
  className,
  containerClassName,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cn(
        tone === "dark" ? "bg-ink-black text-pure-white" : "bg-warm-off-white text-ink-black",
        spacingMap[spacing],
        bordered && (tone === "dark" ? "border-t border-glass-border" : "border-t border-light-outline"),
        className,
      )}
      {...rest}
    >
      {bleed ? children : <div className={cn("container-site", containerClassName)}>{children}</div>}
    </section>
  );
}
