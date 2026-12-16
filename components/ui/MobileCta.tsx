"use client";

import { mobileCta } from "@/content/site-content";
import { useMobileCtaVisible } from "@/hooks/useMobileCtaVisible";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const MobileCta = () => {
  const visible = useMobileCtaVisible();

  return (
    <div
      inert={!visible}
      className={cn(
        "mobile-cta fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex items-center justify-between gap-3 rounded-2xl border border-[#2f3431] bg-[#0a0a0a]/95 p-2 pl-4 shadow-lg shadow-black/40 backdrop-blur-md transition duration-300 md:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      )}
    >
      <p className="leading-tight">
        <span className="block text-sm font-semibold text-[#f1f3ef]">{mobileCta.price}</span>
        <span className="block text-xs text-[#a7ada6]">{mobileCta.note}</span>
      </p>
      <a href="#cennik" className={buttonClasses("primary", "md")}>
        {mobileCta.cta}
      </a>
    </div>
  );
};
