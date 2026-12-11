"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { BookingProvider } from "./Booking";

/** Client-side providers: reduced-motion aware animation config, Lenis, booking popup. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <BookingProvider>{children}</BookingProvider>
      </SmoothScroll>
    </MotionConfig>
  );
}
