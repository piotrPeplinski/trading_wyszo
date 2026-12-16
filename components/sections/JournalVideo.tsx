"use client";

import { journalVideo } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoPlayer } from "@/components/reusable/VideoPlayer";

export const JournalVideo = () => (
  <section id="film" className="relative overflow-hidden py-14 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading title={journalVideo.title} align="center" />
    </div>

    {/* Wider than the text column, but capped so a 16:9 frame never outgrows the viewport height. */}
    <div
      className="mx-auto mt-8 w-full max-w-[min(1400px,calc(85svh*16/9+3rem))] px-4 sm:mt-14 sm:px-6"
    >
      <div className="rounded-2xl shadow-[0_40px_120px_-40px_rgba(186,255,98,0.35),0_24px_48px_-24px_rgba(0,0,0,0.6)]">
        <VideoPlayer
          sources={journalVideo.sources}
          poster={journalVideo.poster}
          label={journalVideo.label}
        />
      </div>
    </div>
  </section>
);
