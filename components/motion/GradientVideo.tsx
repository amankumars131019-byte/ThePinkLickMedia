"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Full-bleed looping gradient video used as a section background.
 * - Landscape file on landscape screens, portrait file on portrait phones (<source media>).
 * - Muted, inline, no controls, hidden from assistive tech (decorative).
 * - Plays only while on screen; prefers-reduced-motion shows a still frame.
 */
export function GradientVideo({
  className,
  orientation = "auto",
}: {
  className?: string;
  /** "auto" switches to the portrait file on portrait screens; "landscape" always uses the wide file */
  orientation?: "auto" | "landscape";
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { landscape, portrait } = site.backgroundVideo;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = true;

    const update = () => {
      if (reduce.matches || !onScreen || document.hidden) {
        video.pause();
        if (reduce.matches) video.currentTime = 0;
      } else {
        // Autoplay can be refused (e.g. battery saver); the poster then stays visible.
        video.play().catch(() => {});
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    io.observe(video);
    reduce.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={landscape.poster}
      className={cn("pointer-events-none absolute inset-0 size-full object-cover", className)}
    >
      {orientation === "auto" && <source src={portrait.webm} type="video/webm" media="(orientation: portrait)" />}
      {orientation === "auto" && <source src={portrait.mp4} type="video/mp4" media="(orientation: portrait)" />}
      <source src={landscape.webm} type="video/webm" />
      <source src={landscape.mp4} type="video/mp4" />
    </video>
  );
}
