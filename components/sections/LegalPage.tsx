import { PageHero } from "./PageHero";
import { formatDate } from "@/lib/utils";

export function LegalPage({ title, sections, updated }: { title: string; sections: { heading: string; body: string }[]; updated: string }) {
  return (
    <>
      <PageHero label="Legal" headline={title} size="lg" />
      <section className="bg-warm-off-white py-section-sm md:py-section-md">
        <div className="container-site max-w-[800px]">
          <p className="font-mono text-mono-sm text-muted-grey uppercase">Last updated {formatDate(updated, { day: "numeric", month: "long", year: "numeric" })}</p>
          <div className="mt-10 flex flex-col gap-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="type-headline-md">{s.heading}</h2>
                <p className="mt-3 text-body-md text-muted-grey md:text-[1.0625rem] md:leading-[1.7]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
