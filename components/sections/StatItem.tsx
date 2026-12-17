import { hero } from "@/content/site-content";

interface StatItemProps {
  stat: (typeof hero.stats)[number];
}

export const StatItem = ({ stat }: StatItemProps) => (
  <li className="flex flex-col items-center gap-1 px-2 text-center">
    <span className="font-display text-2xl font-extrabold text-green-ink sm:text-3xl">
      {stat.value}
      {stat.suffix}
    </span>
    <span className="text-xs leading-snug text-muted sm:text-sm">{stat.label}</span>
  </li>
);
