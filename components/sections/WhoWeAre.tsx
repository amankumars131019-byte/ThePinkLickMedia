import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { whoWeAre, whyUs } from "@/content/home";

export function WhoWeAre() {
  return (
    <section id="about" className="bg-warm-off-white pb-section-sm text-ink-black md:pb-section-md">
      <div className="container-site grid gap-6 pt-6 md:pt-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <SectionLabel tone="plain">{whoWeAre.label}</SectionLabel>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-8">
          <Reveal>
            <p className="text-[1.125rem] leading-[1.6] tracking-[-0.2px] md:text-body-lg">{whoWeAre.paragraphs[0]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[1.125rem] leading-[1.6] tracking-[-0.2px] text-muted-grey md:text-body-lg">{whoWeAre.paragraphs[1]}</p>
          </Reveal>
          <ul className="mt-4 grid gap-6 border-t border-light-outline pt-8 sm:grid-cols-3">
            {whyUs.map((item, i) => (
              <Reveal as="li" key={item.title} delay={0.1 + i * 0.08}>
                <p className="type-mono-label text-deep-magenta">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 font-sans text-[1.0625rem] font-semibold tracking-[-0.3px]">{item.title}</p>
                <p className="mt-1.5 text-body-sm text-muted-grey">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
