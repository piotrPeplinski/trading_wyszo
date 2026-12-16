import { Check, X } from "lucide-react";
import { noSignals } from "@/content/site-content";
import { cn } from "@/lib/utils";

interface SignalColumnProps {
  column: (typeof noSignals.columns)[number];
}

export const SignalColumn = ({ column }: SignalColumnProps) => {
  const Icon = column.positive ? Check : X;

  return (
    <div
      className={cn(
        "rounded-2xl border bg-surface p-6 sm:p-8",
        column.positive
          ? "border-green/50 shadow-[0_0_60px_-24px] shadow-green/60"
          : "border-border"
      )}
    >
      <h3
        className={cn(
          "font-display text-xl font-semibold",
          column.positive ? "text-green-ink" : "text-muted"
        )}
      >
        {column.title}
      </h3>
      <ul className="mt-6 flex flex-col gap-4">
        {column.steps.map((step) => (
          <li key={step} className="flex items-center gap-3">
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                column.positive ? "bg-green/15 text-green-ink" : "bg-border/40 text-muted-2"
              )}
            >
              <Icon size={17} />
            </span>
            <span className={column.positive ? "text-ink" : "text-muted"}>{step}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
