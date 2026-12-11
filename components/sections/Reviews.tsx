"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { reviewsSection, testimonials } from "@/content/testimonials";

/** Dark glass review cards in a horizontal scroll-snap carousel. Hidden until there are real reviews. */
export function Reviews() {
  const scroller = useRef<HTMLUListElement>(null);
  if (testimonials.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 24), behavior: "smooth" });
  };

  const arrowCls =
    "flex size-12 items-center justify-center rounded-full border border-pure-white/20 text-pure-white transition-colors hover:border-hot-pink hover:text-hot-pink";

  return (
    <section aria-labelledby="reviews-heading" className="bg-ink-black py-section-sm text-pure-white md:py-section-lg">
      <div className="container-site">
        <SectionHeading
          id="reviews-heading"
          tone="dark"
          label={reviewsSection.label}
          heading={reviewsSection.heading}
          action={
            <div className="flex gap-3">
              <button type="button" className={arrowCls} onClick={() => scrollBy(-1)} aria-label="Previous review">
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" className={arrowCls} onClick={() => scrollBy(1)} aria-label="Next review">
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          }
        />
        <ul
          ref={scroller}
          className="-mx-page-mobile mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-page-mobile pb-4 [scrollbar-width:none] md:mx-0 md:mt-14 md:px-0"
          aria-label="Client reviews"
        >
          {testimonials.map((t, i) => (
            <li key={i} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <figure className="glass-glow flex h-full flex-col rounded-xl border border-glass-border bg-glass-surface/70 p-6 backdrop-blur-md md:p-8">
                <Stars rating={t.rating ?? 5} />
                <blockquote className="mt-6 flex-1 text-body-md text-pure-white/90">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 border-t border-glass-border pt-6">
                  <p className="text-body-md font-semibold">{t.name}</p>
                  <p className="mt-0.5 font-mono text-mono-sm text-dark-muted">
                    {t.role}, {t.company}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
