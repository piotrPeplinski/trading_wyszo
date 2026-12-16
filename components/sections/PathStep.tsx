import { learningPath } from "@/content/site-content";
import { pathIcons } from "@/components/sections/constants";
import { cn } from "@/lib/utils";

interface PathStepProps {
  step: (typeof learningPath.steps)[number];
  number: number;
  last: boolean;
}

export const PathStep = ({ step, number, last }: PathStepProps) => {
  const Icon = pathIcons[step.icon];

  return (
    <li className="relative flex gap-5 pb-9 lg:flex-col lg:items-center lg:gap-6 lg:px-4 lg:pb-0 lg:text-center">
      {!last && (
        <span
          aria-hidden
          className="absolute bottom-0 left-7 top-14 w-px bg-gradient-to-b from-green/60 to-green/15 lg:bottom-auto lg:left-[calc(50%+28px)] lg:right-[calc(-50%+28px)] lg:top-7 lg:h-px lg:w-auto lg:bg-gradient-to-r"
        />
      )}
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-green/40 bg-surface text-green-ink shadow-[0_0_32px_-10px] shadow-green/60">
        <Icon size={24} />
      </span>
      <div>
        <p className="text-xs font-semibold text-green-ink">Krok {number}</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-ink">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
      </div>
    </li>
  );
};
