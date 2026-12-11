"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { showreelBand } from "@/content/home";
import { site } from "@/content/site";

/**
 * Dark band with an outlined "Watch our reel •" marquee behind a video card.
 * The video is only requested when the visitor presses play (poster image until then).
 */
export function ShowreelBand() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { src, poster } = site.showreel;

  const playButton = (label: string) => (
    <>
      <span className="flex size-16 items-center justify-center rounded-full bg-hot-pink text-ink-black shadow-glow-ring transition-transform duration-300 ease-card group-hover:scale-110 md:size-20">
        <Play className="ml-1 size-6 fill-current md:size-7" aria-hidden="true" />
      </span>
      <span className="type-mono-label rounded-full border border-pure-white/20 bg-ink-black/60 px-4 py-1.5 text-pure-white backdrop-blur-md">
        {label}
      </span>
    </>
  );

  return (
    <section aria-label="Showreel" className="relative overflow-hidden bg-ink-black py-14 text-pure-white md:py-section-lg">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2" aria-hidden="true">
        <Marquee duration={28} pauseOnHover={false}>
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className="text-outline mr-10 font-display text-[6rem] leading-none font-medium tracking-[-0.04em] whitespace-nowrap md:text-[10rem]">
              {showreelBand.marquee} •
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container-site relative">
        <Reveal className="mx-auto max-w-[848px]">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-glass-border bg-glass-surface shadow-video">
            {playing && src ? (
              <video
                ref={videoRef}
                src={src}
                poster={poster.src}
                controls
                autoPlay
                playsInline
                className="size-full object-cover"
                aria-label="ThePinklickMedia showreel"
              />
            ) : (
              <>
                {/* [PLACEHOLDER] showreel poster */}
                <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1024px) 848px, 100vw" className="object-cover opacity-80" />
                <div className="absolute inset-0 bg-ink-black/30" aria-hidden="true" />
                {src ? (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="group absolute inset-0 flex flex-col items-center justify-center gap-4"
                  >
                    {playButton(showreelBand.button)}
                  </button>
                ) : (
                  <Link href="/work" className="group absolute inset-0 flex flex-col items-center justify-center gap-4">
                    {playButton("See our work")}
                  </Link>
                )}
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
