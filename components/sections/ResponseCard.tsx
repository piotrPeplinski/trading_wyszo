import { MessagesSquare } from "lucide-react";
import { system } from "@/content/site-content";
import { ChatVisual } from "@/components/sections/ChatVisual";

export const ResponseCard = () => {
  const { title, description, time, unit } = system.response;

  return (
    <article className="grid items-center gap-8 rounded-2xl border border-green/50 bg-surface p-6 shadow-[0_0_60px_-24px] shadow-green/60 sm:p-8 lg:col-span-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
      <div>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-green/40 bg-green/10 text-green-ink">
          <MessagesSquare size={24} />
        </span>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
          <span className="font-display text-5xl font-extrabold tracking-tight text-green-ink sm:text-6xl">
            {time}
          </span>
          <span className="text-base font-semibold text-ink">{unit}</span>
        </p>
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <ChatVisual />
    </article>
  );
};
