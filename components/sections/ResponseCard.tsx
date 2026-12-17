import Image from "next/image";
import { Clock, MessagesSquare } from "lucide-react";
import { system } from "@/content/site-content";

export const ResponseCard = () => {
  const { title, description, time, unit, image, delay, delayNote } = system.response;

  return (
    <article className="grid items-center gap-8 rounded-2xl border border-green/50 bg-surface p-6 shadow-[0_0_60px_-24px] shadow-green/60 sm:p-8 lg:col-span-6 lg:grid-cols-5 lg:gap-10">
      <div className="lg:col-span-2">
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
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-green/30 bg-green/10 px-3 py-1.5 text-xs font-semibold text-green-ink">
          <Clock size={14} /> {delay}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-muted">{delayNote}</p>
      </div>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-xl border border-border bg-black lg:col-span-3"
      >
        <Image {...image} unoptimized alt={image.alt} className="h-auto w-full" />
      </a>
    </article>
  );
};
