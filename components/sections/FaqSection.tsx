import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqSection, faqs } from "@/content/faqs";

export function FaqSection({ withSchema = false }: { withSchema?: boolean }) {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-light-outline bg-warm-off-white py-section-sm text-ink-black md:py-section-lg">
      <div className="container-site">
        <SectionHeading id="faq-heading" align="center" label={faqSection.label} heading={faqSection.heading} />
        <div className="mx-auto mt-10 max-w-[896px] md:mt-14">
          <Accordion items={faqs} />
        </div>
      </div>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }}
        />
      )}
    </section>
  );
}
