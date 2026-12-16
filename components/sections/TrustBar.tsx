import { Check } from "lucide-react";
import { trustPoints } from "@/content/site-content";

export const TrustBar = () => (
  <section className="border-y border-border bg-bg-soft py-6">
    <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-3 px-4 sm:justify-center sm:px-6">
      {trustPoints.map((point) => (
        <li key={point} className="flex items-center gap-2 text-sm text-muted">
          <Check size={14} className="shrink-0 text-green-ink" />
          {point}
        </li>
      ))}
    </ul>
  </section>
);
