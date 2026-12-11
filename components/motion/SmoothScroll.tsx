"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";

const LenisContext = createContext<Lenis | null>(null);

/** Access the Lenis instance (null when smooth scroll is off, e.g. reduced motion). */
export function useLenis() {
  return useContext(LenisContext);
}

/** Lenis smooth scrolling. Disabled entirely for users who prefer reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ duration: 1.1, anchors: { offset: -96 }, autoRaf: true });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- expose the instance created by this effect
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reduce]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
