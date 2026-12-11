import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clients, clientsSection, showClientLogos } from "@/content/clients";

/**
 * Real client logos in a card grid (design). With fewer than 4 real clients,
 * only the "Built for" strip is shown, as the copy doc requires.
 */
export function ClientLogos() {
  return (
    <section className="bg-warm-off-white py-section-sm text-ink-black md:py-section-md">
      <div className="container-site">
        {showClientLogos && (
          <div className="mb-section-sm grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading label={clientsSection.label} heading={clientsSection.heading} />
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-6 lg:col-span-7">
              {clients.map((c, i) => (
                <Reveal as="li" key={c.name} delay={i * 0.05}>
                  <div className="flex h-20 items-center justify-center rounded-xl border border-light-outline bg-pure-white px-4 md:h-24">
                    {c.logo ? (
                      <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} className="max-h-10 w-auto object-contain grayscale" />
                    ) : (
                      <span className="font-display text-[1.375rem] text-ink-black/70">{c.name}</span>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        )}

        <Reveal>
          <div className="flex flex-col gap-5 border-y border-light-outline py-8 md:flex-row md:items-center md:justify-between md:gap-10">
            <p className="type-mono-label shrink-0 text-muted-grey">{clientsSection.builtForLabel}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end md:gap-x-10" aria-label="Industries we work with">
              {clientsSection.builtFor.map((item) => (
                <li key={item} className="font-display text-[1.375rem] leading-tight text-ink-black/70 md:text-[1.5rem]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
