import { Mail } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { CalendlyInline } from "@/components/sections/CalendlyInline";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { contactPage } from "@/content/contact";
import { site } from "@/content/site";
import { whatsappLink, whatsappNumber } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Book a Free Strategy Call",
  description: "Tell us about your brand and get 3 quick wins on a free 20-minute call.",
  path: "/contact",
  absoluteTitle: true,
});

export default function ContactPage() {
  const wa = whatsappLink();
  return (
    <>
      <PageHero tone="light" label={contactPage.label} headline={contactPage.headline} emphasis={contactPage.headlineEmphasis} intro={contactPage.intro} />
      <section aria-label="Get in touch" className="bg-warm-off-white pb-section-sm md:pb-section-lg">
        <div className="container-site grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="relative rounded-xl border border-light-outline bg-pure-white p-6 md:p-10">
              <h2 className="type-headline-md">{contactPage.formTitle}</h2>
              <p className="mt-2 mb-8 text-body-md text-muted-grey">All fields are required unless marked optional.</p>
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div id="book" className="glass-glow scroll-mt-28 rounded-xl border border-glass-border bg-ink-black p-6 text-pure-white md:p-8">
              <p className="type-mono-label text-hot-pink">Free 20-minute call</p>
              <h2 className="mt-2 font-sans text-title-lg">{contactPage.sideTitle}</h2>
              <p className="mt-2 text-body-md text-dark-muted">{contactPage.sideText}</p>
              <div className="mt-6">
                <CalendlyInline />
              </div>
              <ul className="mt-6 flex flex-col gap-3 border-t border-glass-border pt-6">
                <li>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 text-body-md hover:text-hot-pink">
                    <Mail className="size-5 text-hot-pink" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-body-md hover:text-hot-pink">
                      <WhatsappIcon className="size-5 text-whatsapp" />
                      WhatsApp +{whatsappNumber}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
