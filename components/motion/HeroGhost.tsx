"use client";

import { useEffect, useRef } from "react";
import type { GhostScene } from "./ghost-scene";

/** Reads a theme colour token, e.g. "--color-hot-pink", as a CSS colour string. */
function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/**
 * Decorative 3D ghost that floats around the hero headline and follows the cursor.
 * three.js is imported on the first interaction (or ~4 s after load), so it never delays first paint.
 * Pauses off-screen; prefers-reduced-motion shows it standing still.
 */
export function HeroGhost() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let scene: GhostScene | null = null;
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduce = () => scene?.setReducedMotion(reduce.matches);
    const io = new IntersectionObserver(([entry]) => scene?.setVisible(entry.isIntersecting));

    const start = async () => {
      // Skip devices without WebGL
      const probe = document.createElement("canvas");
      if (!probe.getContext("webgl2") && !probe.getContext("webgl")) return;
      const { createGhostScene } = await import("./ghost-scene");
      if (cancelled) return;
      scene = createGhostScene(el, {
        bodyColor: token("--color-hot-pink") || "hotpink",
        eyeColor: token("--color-ink-black") || "black",
        rimColor: token("--color-soft-blush") || "pink",
        reducedMotion: reduce.matches,
      });
      io.observe(el);
      reduce.addEventListener("change", onReduce);
    };

    // Load three.js on the first interaction, or a few seconds after load, whichever comes first,
    // so the 3D library never competes with the page's first load.
    const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart"] as const;
    let started = false;
    const kick = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, kick));
      clearTimeout(timer);
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(() => void start(), { timeout: 800 });
      else void start();
    };
    events.forEach((e) => window.addEventListener(e, kick, { passive: true, once: true }));
    const timer = setTimeout(kick, 4000);

    return () => {
      cancelled = true;
      started = true;
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, kick));
      io.disconnect();
      reduce.removeEventListener("change", onReduce);
      scene?.dispose();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
