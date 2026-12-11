import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { GradientVideo } from "@/components/motion/GradientVideo";
import { socialIconMap } from "@/components/ui/BrandIcons";
import { services } from "@/content/services";
import { companyNav, site } from "@/content/site";

const colTitle = "type-mono-label text-dark-muted";
const linkCls = "text-body-sm text-pure-white/85 transition-colors duration-180 hover:text-hot-pink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-glass-border bg-ink-black text-pure-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-site pt-section-sm md:pt-section-md">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-mono-label text-hot-pink">{site.tagline}</p>
            <p className="mt-4 max-w-xs text-body-sm text-dark-muted">Made with ♥ in India, for brands worldwide.</p>
            <a href={`mailto:${site.email}`} className={`${linkCls} mt-4 inline-block`}>
              {site.email}
            </a>
          </div>
          <nav aria-label="Services" className="lg:col-span-3">
            <p className={colTitle}>Services</p>
            <ul className="mt-4 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkCls}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company" className="lg:col-span-2">
            <p className={colTitle}>Company</p>
            <ul className="mt-4 space-y-3">
              {companyNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Connect" className="lg:col-span-3">
            <p className={colTitle}>Connect</p>
            <ul className="mt-4 space-y-3">
              {site.socials.map((s) => {
                const Icon = socialIconMap[s.icon];
                return (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-2.5`}>
                      <Icon className="size-4" />
                      {s.label}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-section-sm border-y border-glass-border py-8 md:mt-section-md md:py-10">
          {/* Wordmark with the gradient video playing inside the letters:
              video → text (white on ink, multiply: video shows only through the letters)
              → ink layer (lighten: everything outside the letters becomes exactly the page colour) */}
          <div className="relative isolate overflow-hidden bg-deep-magenta">
            <GradientVideo orientation="landscape" className="opacity-75 brightness-[1.8] saturate-[1.25]" />
            <p className="relative bg-ink-black text-center font-display text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] text-pure-white mix-blend-multiply xl:text-[10.5rem]">
              The<span className="italic">Pinklick</span>Media
            </p>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink-black mix-blend-lighten" />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-6 pt-8 pb-24 md:flex-row md:items-center md:justify-between md:pb-28">
          <p className="font-mono text-mono-sm text-dark-muted">
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-mono-sm text-dark-muted">
            <li>
              <Link href="/privacy" className="hover:text-pure-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-pure-white">
                Terms
              </Link>
            </li>
            <li>
              <a href="#top" className="type-mono-label inline-flex items-center gap-1.5 text-pure-white hover:text-hot-pink">
                Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
