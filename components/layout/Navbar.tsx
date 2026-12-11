"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/content/site";
import { cn } from "@/lib/utils";
import { BookCallButton } from "./Booking";
import { MobileMenu } from "./MobileMenu";

/**
 * Floating glass pill navbar. Shrinks slightly and increases blur once scrolled,
 * hides on scroll down and reappears on scroll up.
 */
export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (menuOpen) return;
    if (!reduce && y > 160 && y > prev + 2) setHidden(true);
    else if (y < prev - 2 || y <= 160) setHidden(false);
  });

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-hot-pink focus:px-5 focus:py-3 focus:text-ink-black"
      >
        Skip to content
      </a>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-3 z-50 px-page-mobile md:top-5 md:px-page"
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "pointer-events-auto mx-auto flex max-w-site items-center justify-between rounded-full border border-pure-white/15 shadow-nav transition-[padding,background-color,backdrop-filter,max-width] duration-300 ease-card",
            scrolled
              ? "max-w-[1180px] bg-ink-black/85 py-2 pr-2 pl-5 backdrop-blur-2xl md:pl-6"
              : "bg-ink-black/75 py-2.5 pr-2.5 pl-5 backdrop-blur-xl md:py-3 md:pl-6",
          )}
        >
          <Link href="/" className="rounded-full">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "text-body-sm transition-colors duration-180",
                    isActive(item.href) ? "text-hot-pink" : "text-pure-white/85 hover:text-hot-pink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <BookCallButton size="sm" />
          </div>

          <button
            type="button"
            className="type-mono-label flex h-10 items-center gap-2 rounded-full bg-pure-white/10 px-4 text-pure-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
            <Menu className="size-[18px]" aria-hidden="true" />
          </button>
        </nav>
      </motion.header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
