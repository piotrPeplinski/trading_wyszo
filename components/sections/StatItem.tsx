import { hero } from "@/content/site-content";

interface StatItemProps {
  stat: (typeof hero.stats)[number];
}

export const StatItem = ({ stat }: StatItemProps) => (
  <span className="flex items-baseline gap-2.5 whitespace-nowrap px-4">
    <span className="font-display text-2xl font-extrabold text-green-ink sm:text-3xl">
      {stat.value}
      {stat.suffix}
    </span>
    <span className="text-sm text-muted">{stat.label}</span>
  </span>
);
