import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  title: string;
  description: string;
  className?: string;
  children: ReactNode;
}

export const BentoCard = ({ title, description, className, children }: BentoCardProps) => (
  <article
    className={cn(
      "flex flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7",
      className
    )}
  >
    <div aria-hidden className="flex min-h-40 flex-1 flex-col justify-center">
      {children}
    </div>
    <h3 className="mt-6 font-display text-xl font-semibold text-ink">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
  </article>
);
