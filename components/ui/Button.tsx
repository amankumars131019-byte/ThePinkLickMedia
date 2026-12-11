import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "dark" | "outline-light" | "outline-dark" | "light";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-sans text-label-lg whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-180 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-hot-pink text-ink-black shadow-glow hover:shadow-glow-lg hover:bg-hot-pink focus-visible:outline-hot-pink",
  dark: "bg-ink-black text-pure-white hover:bg-glass-surface",
  light: "bg-pure-white text-ink-black hover:bg-soft-blush",
  "outline-light": "border border-pure-white/25 text-pure-white hover:border-pure-white/60 hover:bg-pure-white/5",
  "outline-dark": "border border-ink-black/15 bg-pure-white text-ink-black hover:border-ink-black/40",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-5",
  md: "h-12 px-7",
  lg: "h-[52px] px-8",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  /** Magnetic hover. Defaults to on for the primary variant. */
  magnetic?: boolean;
  fullWidth?: boolean;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

/** Pill button. Renders a Next.js <Link> when `href` is given, otherwise a <button>. */
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", className, children, magnetic, fullWidth, ...rest } = props;
  const classes = buttonClasses({ variant, size, className: cn(fullWidth && "w-full", className) });
  const isMagnetic = magnetic ?? variant === "primary";

  const el =
    "href" in rest && rest.href !== undefined ? (
      <Link {...(rest as Omit<ButtonAsLink, keyof CommonProps>)} className={classes}>
        {children}
      </Link>
    ) : (
      <button type="button" {...(rest as Omit<ButtonAsButton, keyof CommonProps>)} className={classes}>
        {children}
      </button>
    );

  if (!isMagnetic || fullWidth) return el;
  return <Magnetic>{el}</Magnetic>;
}
