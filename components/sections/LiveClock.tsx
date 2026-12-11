"use client";

import { useEffect, useState } from "react";

/** Live local studio time, e.g. "IST 11:17". Renders a placeholder until mounted to avoid hydration mismatch. */
export function LiveClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <span className="inline-flex items-center gap-2">
      <span className="size-2 rounded-full bg-hot-pink" aria-hidden="true" />
      <span>
        {label} <time suppressHydrationWarning>{time ?? "--:--"}</time>
      </span>
    </span>
  );
}
