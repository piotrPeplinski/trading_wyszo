import { hero } from "@/content/site-content";
import { StatItem } from "@/components/sections/StatItem";

export const StatsStrip = () => (
  <section aria-label="JW Trading w liczbach" className="border-y border-border bg-bg-soft py-6">
    <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-4 sm:px-6 lg:grid-cols-4">
      {hero.stats.map((stat) => (
        <StatItem key={stat.label} stat={stat} />
      ))}
    </ul>
  </section>
);
