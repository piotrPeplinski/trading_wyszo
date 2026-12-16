import { Check } from "lucide-react";
import { system } from "@/content/site-content";

export const AnalysesVisual = () => (
  <div className="grid grid-cols-7 gap-1.5">
    {system.analyses.days.map((day) => (
      <div key={day} className="flex flex-col items-center gap-2">
        <span className="flex aspect-square w-full max-w-10 items-center justify-center rounded-lg border border-green/40 bg-green/15 text-green-ink">
          <Check size={16} />
        </span>
        <span className="text-xs text-muted">{day}</span>
      </div>
    ))}
  </div>
);
