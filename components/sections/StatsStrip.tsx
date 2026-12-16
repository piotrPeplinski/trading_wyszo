import { hero } from "@/content/site-content";
import { Marquee } from "@/components/ui/Marquee";
import { StatItem } from "@/components/sections/StatItem";
import { statsRepeat } from "@/components/sections/constants";

export const StatsStrip = () => (
  <section aria-label="JWFOREX w liczbach" className="border-y border-border bg-bg-soft py-5">
    <Marquee>
      {statsRepeat.flatMap((copy) =>
        hero.stats.map((stat) => <StatItem key={copy + stat.label} stat={stat} />)
      )}
    </Marquee>
  </section>
);
