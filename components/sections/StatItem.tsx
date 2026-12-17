import { hero } from "@/content/site-content";

interface StatItemProps {
  stat: (typeof hero.stats)[number];
}

export const StatItem = ({ stat }: StatItemProps) => (
  <li className="flex flex-col items-center gap-1 text-center sm:px-2">
    <span className="font-display text-2xl font-extrabold text-green-ink sm:text-3xl">
      {stat.value}
      {stat.suffix}
    </span>
    <span className="text-[11px] leading-snug text-muted min-[390px]:text-xs sm:text-sm">{stat.label}</span>
  </li>
);
