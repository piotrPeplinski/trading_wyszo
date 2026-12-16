import { Check } from "lucide-react";
import { hero } from "@/content/site-content";

export const HeroHighlights = () => (
  <ul className="mt-7 flex flex-col items-center gap-2 text-sm text-muted lg:flex-row lg:gap-7">
    {hero.highlights.map((item) => (
      <li key={item} className="flex items-center gap-2">
        <Check size={16} className="shrink-0 text-green-ink" />
        {item}
      </li>
    ))}
  </ul>
);
