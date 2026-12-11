import { PenTool, Search, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSection } from "@/content/home";

const icons = { search: Search, create: PenTool, scale: TrendingUp };

export function Process({ bordered = false }: { bordered?: boolean }) {
  return (
    <section className={`bg-warm-off-white py-section-sm text-ink-black md:py-section-md ${bordered ? "border-t border-light-outline" : ""}`}>
      <div className="container-site">
        <SectionHeading label={processSection.label} heading={processSection.heading} />
        <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {processSection.steps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <Reveal as="li" key={step.title} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-xl border border-light-outline bg-pure-white p-6 transition-[transform,box-shadow] duration-300 ease-card hover:-translate-y-1.5 hover:shadow-card-hover md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="type-mono-label text-deep-magenta">{String(i + 1).padStart(2, "0")}</span>
                    <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-sans text-title-lg">{step.title}</h3>
                  <p className="mt-3 text-body-md text-muted-grey">{step.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
