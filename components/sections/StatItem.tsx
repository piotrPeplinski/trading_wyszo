import { hero } from "@/content/site-content";

interface StatItemProps {
  stat: (typeof hero.stats)[number];
}

export const StatItem = ({ stat }: StatItemProps) => (
  <span className="flex items-center gap-2 whitespace-nowrap px-4 text-sm leading-5">
    <span className="font-bold text-green-ink">
      {stat.value}
      {stat.suffix}
    </span>
    <span className="text-muted">{stat.label}</span>
  </span>
);
