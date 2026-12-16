import { heroVideo } from "@/content/site-content";
import { VideoPlayer } from "@/components/reusable/VideoPlayer";

export const HeroVideo = () => (
  <div id="film" className="mt-12 w-full max-w-6xl scroll-mt-28 sm:mt-14">
    <div className="rounded-2xl border border-green/30 shadow-[0_0_90px_-24px_rgba(186,255,114,0.45)]">
      <VideoPlayer
        sources={heroVideo.sources}
        poster={heroVideo.poster}
        label={heroVideo.label}
      />
    </div>
    <p className="mt-4 text-sm text-muted">{heroVideo.title}</p>
  </div>
);
