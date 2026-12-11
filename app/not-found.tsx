import type { Metadata } from "next";
import { Marquee } from "@/components/motion/Marquee";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink-black pt-32 pb-section-sm text-pure-white">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-60" aria-hidden="true">
        <Marquee duration={30} pauseOnHover={false}>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="text-outline mr-10 font-display text-[10rem] leading-none font-medium tracking-[-0.04em] md:text-[16rem]">
              404 •
            </span>
          ))}
        </Marquee>
      </div>
      <div className="container-site relative flex flex-col items-start md:items-center md:text-center">
        <SectionLabel tone="dark">Error 404</SectionLabel>
        <TextReveal as="h1" trigger="load" text="This page scrolled away." emphasis="scrolled away." className="type-display-xl mt-8 max-w-[14ch] text-balance" />
        <p className="animate-fade-up mt-6 max-w-lg text-[1.125rem] leading-[1.6] text-dark-muted [animation-delay:400ms]">
          The page you&apos;re looking for doesn&apos;t exist, but your next customer might.
        </p>
        <div className="animate-fade-up mt-10 [animation-delay:550ms]">
          <Button href="/" size="lg">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  );
}
