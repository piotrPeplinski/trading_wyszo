import { hero } from "@/content/site-content";
import { HERO_PERK_ICONS } from "@/components/sections/constants";

export const HeroPerks = () => (
  <div className="flex flex-col items-center gap-3">
    <p className="text-sm font-medium text-muted">{hero.perksTitle}</p>
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-green/25 bg-green/15 shadow-[0_0_50px_-20px_rgba(186,255,114,0.5)] lg:grid-cols-5">
      {hero.perks.map((perk, i) => {
        const Icon = HERO_PERK_ICONS[i];
        return (
          <li
            key={perk}
            className="flex items-center justify-center gap-2.5 bg-bg px-3 py-2.5 text-left text-xs font-medium text-ink last:col-span-2 sm:text-[13px] lg:px-4 lg:last:col-span-1"
          >
            <Icon aria-hidden size={18} className="shrink-0 text-green-ink" />
            {perk}
          </li>
        );
      })}
    </ul>
  </div>
);
