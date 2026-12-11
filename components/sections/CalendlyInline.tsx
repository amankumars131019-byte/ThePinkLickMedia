"use client";

import { useEffect, useRef, useState } from "react";
import { calendlyEmbedSrc } from "@/components/layout/Booking";
import { calendlyUrl } from "@/lib/env";

/** Inline Calendly scheduler. The iframe is only created once the panel is near the viewport. */
export function CalendlyInline() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !calendlyUrl) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!calendlyUrl) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-md border border-dashed border-glass-border p-6 text-center font-mono text-mono-sm text-dark-muted">
        [PLACEHOLDER] Set NEXT_PUBLIC_CALENDLY_URL to show the booking calendar here.
      </div>
    );
  }

  return (
    <div ref={ref} className="h-[680px] overflow-hidden rounded-md bg-glass-surface">
      {load ? (
        <iframe title="Book a free 20-minute call on Calendly" src={calendlyEmbedSrc("dark")} className="size-full border-0" loading="lazy" />
      ) : (
        <div className="flex size-full items-center justify-center font-mono text-mono-sm text-dark-muted">Loading calendar…</div>
      )}
    </div>
  );
}
