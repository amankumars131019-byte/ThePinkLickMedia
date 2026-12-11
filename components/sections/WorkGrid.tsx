"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { workPage } from "@/content/case-studies";
import type { CaseStudy } from "@/content/types";
import { cn } from "@/lib/utils";
import { CaseStudyCard } from "./CaseStudyCard";

type Filter = (typeof workPage.filters)[number];

/** Filter tabs (All · Reels · Ads · …) + case study grid. */
export function WorkGrid({ studies }: { studies: CaseStudy[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? studies : studies.filter((s) => s.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter work by type" className="-mx-page-mobile flex gap-2 overflow-x-auto px-page-mobile pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {workPage.filters.map((f) => {
          const count = f === "All" ? studies.length : studies.filter((s) => s.categories.includes(f)).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              disabled={count === 0}
              className={cn(
                "type-mono-label shrink-0 rounded-full border px-4 py-2.5 transition-colors duration-180 disabled:opacity-40",
                filter === f ? "border-ink-black bg-ink-black text-pure-white" : "border-light-outline bg-pure-white text-ink-black hover:border-ink-black/40",
              )}
            >
              {f} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>
      <motion.ul layout className="mt-10 grid items-start gap-6 md:mt-12 md:grid-cols-2 md:gap-10">
        <AnimatePresence mode="popLayout">
          {visible.map((study, i) => (
            <motion.li
              key={study.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={i % 2 === 1 ? "md:mt-12" : undefined}
            >
              <CaseStudyCard study={study} headingLevel="h2" aspect={i % 3 === 0 ? "portrait" : "landscape"} priority={i < 2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
