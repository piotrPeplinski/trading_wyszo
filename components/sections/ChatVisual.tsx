import Image from "next/image";
import { Clock } from "lucide-react";
import { system } from "@/content/site-content";

export const ChatVisual = () => {
  const { question, asker, chart, delay, mentor, answer, caption } = system.response.chat;

  return (
    <div aria-hidden className="rounded-2xl border border-border bg-bg-soft p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-border text-xs font-semibold text-muted">
          {asker}
        </span>
        <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md bg-surface p-3">
          <p className="text-sm text-ink">{question}</p>
          <Image
            src={chart}
            alt=""
            width={546}
            height={297}
            className="mt-2 h-auto w-full rounded-lg"
          />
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
      <p className="mt-3 text-center text-[11px] text-muted-2">{caption}</p>
    </div>
  );
};
