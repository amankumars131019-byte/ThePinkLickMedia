import { Clapperboard, LayoutTemplate, Megaphone, Palette, Sparkles, TrendingUp, type LucideProps } from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/content/types";

const map = {
  social: Megaphone,
  video: Clapperboard,
  ads: TrendingUp,
  branding: Palette,
  ai: Sparkles,
  website: LayoutTemplate,
} satisfies Record<ServiceIconName, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = map[name];
  return <Icon aria-hidden="true" strokeWidth={1.6} {...props} />;
}
