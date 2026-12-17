import { ArrowUpRight } from "lucide-react";
import { instagramProof } from "@/content/site-content";
import { InstagramIcon } from "@/components/ui/SocialIcons";

export const InstagramStrip = () => (
  <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
    <div className="rounded-2xl border border-green/30 bg-surface p-6 sm:p-8">
      <h3 className="text-center font-display text-2xl font-bold text-ink">{instagramProof.title}</h3>
      <p className="mt-2 text-center text-sm text-muted">{instagramProof.description}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {instagramProof.tiles.map((tile) => (
          <li key={tile.label}>
            <a
              href={tile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-bg px-4 py-3 transition-colors hover:border-green/50"
            >
              <InstagramIcon size={20} className="shrink-0 text-green-ink" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">{tile.label}</span>
                <span className="block text-xs text-muted">{tile.detail}</span>
              </span>
              <ArrowUpRight size={16} aria-hidden className="shrink-0 text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
