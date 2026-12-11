import Image from "next/image";
import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import type { CaseStudy } from "@/content/types";
import { cn } from "@/lib/utils";

/** Work card: cover, brand, one-liner, tags and either real results or a "Concept" note. */
export function CaseStudyCard({
  study,
  aspect = "landscape",
  priority,
  headingLevel = "h3",
}: {
  study: CaseStudy;
  aspect?: "portrait" | "landscape";
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-light-outline bg-pure-white transition-[transform,box-shadow] duration-300 ease-card hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className={cn("relative overflow-hidden bg-soft-blush", aspect === "portrait" ? "aspect-[4/5]" : "aspect-[4/3]")} data-cursor="view">
        <Image
          src={study.cover.src}
          alt={study.cover.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="object-cover transition-transform duration-500 ease-card group-hover:scale-[1.04]"
        />
        {study.kind === "Concept" && (
          <span className="type-mono-label absolute top-4 right-4 rounded-full bg-ink-black/80 px-3 py-1 text-pure-white backdrop-blur-md">Concept</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <H className="type-headline-md">
          <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {study.brand}
          </Link>
        </H>
        <p className="mt-2 text-body-md text-muted-grey">{study.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services">
          {study.categories.map((c) => (
            <li key={c}>
              <Chip>{c}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between gap-4 border-t border-light-outline pt-5">
            {study.results.length > 0 ? (
              <dl className="grid flex-1 grid-cols-3 gap-4">
                {study.results.slice(0, 3).map((r) => (
                  <div key={r.label}>
                    <dt className="sr-only">{r.label}</dt>
                    <dd className="font-display text-[1.625rem] leading-none font-semibold text-deep-magenta">{r.value}</dd>
                    <dd className="mt-2 font-mono text-mono-sm text-muted-grey">{r.label}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="font-mono text-mono-sm text-muted-grey">
                {study.industry} · {study.country}
              </p>
            )}
            <span className="type-mono-label shrink-0 text-deep-magenta" aria-hidden="true">
              View →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
