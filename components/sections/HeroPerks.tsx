import { hero } from "@/content/site-content";

export const HeroPerks = () => (
  <ul className="flex flex-wrap justify-center gap-2">
    {hero.perks.map((perk) => (
      <li
        key={perk}
        className="flex items-center gap-2 rounded-full border border-green/30 bg-green/10 px-3.5 py-1.5 text-xs font-medium text-ink sm:text-sm"
      >
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-green-ink" />
        {perk}
      </li>
    ))}
  </ul>
);
