"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Chip } from "@/components/ui/Chip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesSection } from "@/content/home";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

/**
 * Stacked service rows. On desktop a row expands on hover to show its intro and
 * a preview image follows the cursor.
 */
export function ServicesList() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 28, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const showPreview = finePointer && !reduce && active !== null;

  function onMove(e: React.PointerEvent) {
    if (!sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  return (
    <section id="services" className="border-t border-light-outline bg-warm-off-white py-section-sm text-ink-black md:py-section-lg">
      <div className="container-site">
        <SectionHeading
          label={servicesSection.label}
          heading={servicesSection.heading}
          action={
            <Link href="/services" className="type-mono-label inline-flex items-center gap-2 text-deep-magenta hover:text-ink-black">
              All services <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <div
          ref={sectionRef}
          className="relative mt-10 border-b border-light-outline md:mt-14"
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
        >
          <ul>
            {services.map((s, i) => {
              const isActive = active === i;
              return (
                <Reveal as="li" key={s.slug} delay={i * 0.04} y={16}>
                  <Link
                    href={`/services/${s.slug}`}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    className="group block border-t border-light-outline py-5 md:py-8"
                  >
                    <div className="flex items-center justify-between gap-6">
                      <h3 className="type-service-row transition-colors duration-180 group-hover:text-deep-magenta">{s.name}</h3>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-light-outline bg-pure-white transition-colors duration-180 group-hover:border-hot-pink group-hover:bg-hot-pink md:size-14">
                        <ArrowUpRight className="size-5 md:size-6" aria-hidden="true" />
                      </span>
                    </div>
                    <ul className="mt-4 hidden flex-wrap gap-2 md:flex" aria-label={`${s.name} includes`}>
                      {s.included.slice(0, 3).map((item) => (
                        <li key={item}>
                          <Chip tone="muted">{item}</Chip>
                        </li>
                      ))}
                    </ul>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-card",
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <p className="overflow-hidden text-body-md text-muted-grey md:max-w-2xl lg:pr-[360px]">
                        <span className="block pt-4">{s.intro}</span>
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          <AnimatePresence>
            {showPreview && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-10 h-[300px] w-[240px] overflow-hidden rounded-xl shadow-card-hover"
                style={{ x, y, translateX: "-50%", translateY: "-50%" }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {services.map((s, i) => (
                  <Image
                    key={s.slug}
                    src={s.preview.src}
                    alt=""
                    fill
                    sizes="240px"
                    className={cn("object-cover transition-opacity duration-300", active === i ? "opacity-100" : "opacity-0")}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
