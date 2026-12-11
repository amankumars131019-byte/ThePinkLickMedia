"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { question: string; answer: string };

/** Numbered accordion (01–0n). One item open at a time; first open by default. */
export function Accordion({ items, defaultOpen = 0 }: { items: AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="border-b border-light-outline">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.question} className="border-t border-light-outline">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-4 py-6 text-left md:gap-6"
              >
                <span className="type-mono-label w-6 shrink-0 text-deep-magenta">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-sans text-[1.125rem] leading-snug font-semibold tracking-[-0.3px] md:text-title-lg">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full border transition-[transform,border-color,color] duration-300 ease-card",
                    isOpen ? "rotate-45 border-deep-magenta text-deep-magenta" : "border-light-outline bg-pure-white text-ink-black group-hover:border-ink-black/40",
                  )}
                  aria-hidden="true"
                >
                  <Plus className="size-5" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-6 pl-10 text-body-md text-muted-grey md:pl-12">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
