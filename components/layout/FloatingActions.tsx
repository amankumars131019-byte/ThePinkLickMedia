import Link from "next/link";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { whatsappLink } from "@/lib/env";

/** Persistent bottom-left "Talk to us / Our work" pills and the floating WhatsApp button. */
export function FloatingActions() {
  const wa = whatsappLink();
  return (
    <>
      <div className="fixed bottom-6 left-6 z-40 hidden items-center gap-2.5 md:flex">
        <Link
          href="/contact"
          className="type-mono-label rounded-full border border-pure-white/20 bg-ink-black/85 px-5 py-3 text-pure-white shadow-nav backdrop-blur-md transition-colors duration-180 hover:border-hot-pink hover:text-hot-pink"
        >
          Talk to us
        </Link>
        <Link
          href="/work"
          className="type-mono-label rounded-full border border-light-outline bg-warm-off-white/95 px-5 py-3 text-ink-black shadow-nav backdrop-blur-md transition-colors duration-180 hover:bg-soft-blush"
        >
          Our work
        </Link>
      </div>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          className="fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-ink-black shadow-whatsapp transition-transform duration-300 ease-card hover:-translate-y-1 md:right-6 md:bottom-6"
        >
          <WhatsappIcon className="size-7" />
        </a>
      )}
    </>
  );
}
