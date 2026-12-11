import { hero } from "@/content/home";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "ThePinklickMedia — We don't chase likes. We get you customers.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: hero.eyebrow, title: hero.headline, emphasis: hero.headlineEmphasis });
}
