import { TrendingDown, TrendingUp } from "lucide-react";
import { system } from "@/content/site-content";
import { cn } from "@/lib/utils";

export const CaseStudiesVisual = () => (
  <div className="flex flex-col gap-3">
    {system.caseStudies.items.map((item) => {
      const Icon = item.win ? TrendingUp : TrendingDown;

      return (
        <div
          key={item.label}
          className={cn(
            "flex items-center gap-3 rounded-xl border p-3",
            item.win ? "border-green/35 bg-green/10" : "border-red-400/30 bg-red-400/10"
          )}
        >
          <Icon size={28} className={item.win ? "text-green-ink" : "text-red-400"} />
          <div>
            <p className="text-sm font-semibold text-ink">{item.label}</p>
            <p className="text-xs text-muted">{item.note}</p>
          </div>
        </div>
      );
    })}
  </div>
);
