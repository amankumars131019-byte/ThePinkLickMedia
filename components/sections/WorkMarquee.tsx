import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/motion/Marquee";
import { workTiles } from "@/content/home";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

function Tile({ img, height }: { img: ImageAsset; height: "tall" | "short" }) {
  const ratio = img.width / img.height;
  return (
    <Link
      href="/work"
      data-cursor="view"
      tabIndex={-1}
      className="group relative mr-4 block shrink-0 overflow-hidden rounded-xl border border-glass-border bg-glass-surface md:mr-6"
      style={{ aspectRatio: ratio }}
    >
      <div className={cn("relative", height === "tall" ? "h-[200px] md:h-[300px]" : "h-[170px] md:h-[240px]")} style={{ aspectRatio: ratio }}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 768px) 400px, 260px"
          className="object-cover transition-transform duration-500 ease-card group-hover:scale-[1.04]"
        />
      </div>
    </Link>
  );
}

/** Two rows of work tiles scrolling in opposite directions. */
export function WorkMarquee() {
  return (
    <section aria-label="A selection of our work" className="border-b border-glass-border bg-ink-black pt-4 pb-section-sm md:pt-6 md:pb-20">
      <div className="flex flex-col gap-4 md:gap-6">
        <Marquee direction="left" duration={48}>
          {workTiles.rowOne.map((img, i) => (
            <Tile key={i} img={img} height="tall" />
          ))}
        </Marquee>
        <Marquee direction="right" duration={54}>
          {workTiles.rowTwo.map((img, i) => (
            <Tile key={i} img={img} height="short" />
          ))}
        </Marquee>
      </div>
      <p className="sr-only">
        <Link href="/work">Browse all our work</Link>
      </p>
    </section>
  );
}
