"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { useLenis } from "@/components/motion/SmoothScroll";
import { calendlyUrl } from "@/lib/env";

type BookingContextValue = { open: () => void };
const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  return useContext(BookingContext);
}

/** Calendly embed URL with brand colours and without the cookie banner. */
export function calendlyEmbedSrc(background: "light" | "dark" = "light") {
  if (!calendlyUrl) return "";
  const url = new URL(calendlyUrl);
  url.searchParams.set("hide_gdpr_banner", "1");
  url.searchParams.set("primary_color", "ff2e88");
  if (background === "dark") {
    url.searchParams.set("background_color", "16161d");
    url.searchParams.set("text_color", "ffffff");
  }
  return url.toString();
}

/**
 * Provides the "Book a call" popup. The Calendly page is loaded in an iframe only
 * when the popup opens, so it costs nothing on page load.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [isOpen, lenis, close]);

  return (
    <BookingContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button type="button" aria-label="Close booking" tabIndex={-1} className="absolute inset-0 bg-ink-black/70 backdrop-blur-sm" onClick={close} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Book a free call"
              className="relative flex h-[min(760px,92dvh)] w-full max-w-[960px] flex-col overflow-hidden rounded-xl border border-glass-border bg-pure-white shadow-video"
              initial={{ y: 24, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 24, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-light-outline px-5 py-3">
                <p className="type-mono-label text-ink-black">Book a free 20-minute call</p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="flex size-10 items-center justify-center rounded-full border border-light-outline text-ink-black hover:border-ink-black/40"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <iframe title="Book a call with ThePinklickMedia on Calendly" src={calendlyEmbedSrc("light")} className="h-full w-full flex-1 border-0" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}

/** Any "Book a Free Call" button. Opens the Calendly popup; falls back to /contact#book if Calendly isn't configured. */
export function BookCallButton({
  children = "Book a Free Call",
  variant = "primary",
  size = "md",
  className,
  fullWidth,
  onClick,
}: {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  fullWidth?: boolean;
  onClick?: () => void;
}) {
  const booking = useBooking();
  if (!calendlyUrl || !booking) {
    return (
      <Button href="/contact#book" variant={variant} size={size} className={className} fullWidth={fullWidth} onClick={onClick}>
        {children}
      </Button>
    );
  }
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      fullWidth={fullWidth}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        booking.open();
      }}
    >
      {children}
    </Button>
  );
}

/** Plain text link version, for inline "Book a call" mentions. */
export function BookCallLink({ children, className }: { children: ReactNode; className?: string }) {
  const booking = useBooking();
  if (!calendlyUrl || !booking) return <Link href="/contact#book" className={className}>{children}</Link>;
  return (
    <button type="button" className={className} onClick={booking.open} aria-haspopup="dialog">
      {children}
    </button>
  );
}
