import Image from "next/image";
import { Clock } from "lucide-react";
import { system } from "@/content/site-content";

export const ChatVisual = () => {
  const { question, asker, delay, mentor, answer } = system.response.chat;

  return (
    <div aria-hidden className="rounded-2xl border border-border bg-bg-soft p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-border text-xs font-semibold text-muted">
          {asker}
        </span>
        <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md bg-surface p-3">
          <p className="text-sm text-ink">{question}</p>
          <svg viewBox="0 0 220 64" className="mt-2 h-16 w-full rounded-lg bg-bg-soft">
            <rect x="92" y="34" width="118" height="16" rx="3" className="fill-green/15" />
            <path
              d="M8 20 34 34 58 24 88 50 118 26 144 38 176 14 208 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="stroke-green-ink"
            />
          </svg>
        </div>
      </div>
      <p className="my-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-green-ink">
        <Clock size={13} /> {delay}
      </p>
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-green/50 bg-[#0a0a0a]">
          <Image src="/jw-logo-mark.png" alt="" width={19} height={26} className="h-5 w-auto" />
        </span>
        <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-green/30 bg-green/10 p-3">
          <p className="text-xs font-semibold text-green-ink">{mentor}</p>
          <p className="mt-1 text-sm text-ink">{answer}</p>
        </div>
      </div>
    </div>
  );
};
