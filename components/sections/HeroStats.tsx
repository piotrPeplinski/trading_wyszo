import { hero } from "@/content/site-content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export const HeroStats = () => (
  <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-16 lg:grid-cols-4">
    {hero.stats.map((stat) => (
      <div key={stat.label} className="flex flex-col gap-1 bg-bg-soft p-5 sm:p-6">
        <dt className="order-2 text-xs text-muted sm:text-sm">{stat.label}</dt>
        <dd className="font-display text-2xl font-bold tabular-nums text-ink sm:text-3xl">
          <AnimatedCounter
            value={stat.value}
            suffix={stat.suffix}
            decimals={stat.decimals ?? 0}
          />
        </dd>
      </div>
    ))}
  </dl>
);
