import Image from "next/image";
import { instagramProof, site } from "@/content/site-content";

export const HeroInstagram = () => (
  <a
    href={site.contact.instagramUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full px-3 py-1.5 text-xs text-muted transition-colors hover:text-ink sm:text-sm"
  >
    <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-green/40 bg-black">
      <Image src="/jw_nobg.png" alt="" width={64} height={64} className="h-full w-full scale-[1.9] object-contain" />
    </span>
    <span className="font-semibold text-ink">@{site.contact.instagram}</span>
    <span>{instagramProof.heroLine}</span>
  </a>
);
