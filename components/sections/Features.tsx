"use client";

import { X, Check } from "lucide-react";
import { comparisonRows } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export const Features = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Co nas wyróżnia"
          title="Nie kolejny kanał z sygnałami."
          description="Pięć rzeczy, które realnie odróżniają JWFOREX od typowych społeczności tradingowych."
        />

        <div
          className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface sm:mt-14"
        >
          <div className="grid grid-cols-2">
            <div className="flex items-center justify-center gap-1 border-b border-r border-border bg-red/10 px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-4">
              <X size={18} className="text-red" />
              <span className="text-sm font-semibold text-red sm:text-base">
                Bez JWFOREX
              </span>
            </div>
            <div className="flex items-center justify-center gap-1 border-b border-border bg-green/10 px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-4">
              <Check size={18} className="text-green-ink" />
              <span className="text-sm font-semibold text-green-ink sm:text-base">
                Z JWFOREX
              </span>
            </div>
          </div>

          <div className="divide-y divide-border">
            {comparisonRows.map((row, i) => (
              <div
                key={row.with}
                className={cn("grid grid-cols-2", i % 2 === 1 && "bg-bg-soft/40")}
              >
                <div className="flex items-center gap-1.5 border-r border-border px-2.5 py-2.5 sm:gap-3 sm:px-5 sm:py-5">
                  <X size={16} className="mt-0.5 shrink-0 text-red/70" />
                  <span className="text-sm leading-relaxed text-muted  sm:text-base">
                    {row.without}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-2.5 sm:gap-3 sm:px-5 sm:py-5">
                  <Check size={16} className="mt-0.5 shrink-0 text-green-ink" />
                  <span className="text-sm leading-relaxed text-ink/90 sm:text-base">
                    {row.with}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
