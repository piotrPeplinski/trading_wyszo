"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { hero, journalVideo, site } from "@/content/site-content";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HeroStats } from "@/components/sections/HeroStats";
import { scrollToId } from "@/lib/utils";

export const Hero = () => {
  const [viewers, setViewers] = useState<number | null>(null);

  useEffect(() => {
    // client-only random value — computed after mount to avoid SSR hydration mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setViewers(Math.floor(Math.random() * 26) + 5);
  }, []);

  return (
    <section id="top" className="relative pt-28 pb-12 sm:pt-32 sm:pb-20 lg:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="hero-enter flex flex-col items-start">
            <Badge>
              {hero.badge} · {site.tagline}
            </Badge>

            <h1 className="mt-6 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-ink min-[390px]:text-4xl sm:text-5xl lg:text-[3.25rem]">
              {hero.headline.map((line) => (
                <span key={line} className="block">
                  {line === hero.shimmerWord ? (
                    <span className="text-shimmer">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button size="lg" onClick={() => scrollToId("cennik")}>
                {hero.ctaPrimary} <ArrowRight size={18} />
              </Button>
              <a
                href="#kurs"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-medium text-muted transition-colors hover:border-green/50 hover:text-ink sm:h-13"
              >
                {hero.ctaSecondary} <ChevronDown size={16} />
              </a>
            </div>

            {viewers && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 flex items-center gap-2 text-xs text-muted"
              >
                <span className="live-pulse h-2 w-2 rounded-full bg-green" />
                {viewers} osób ogląda teraz tę stronę
              </motion.div>
            )}
          </div>

          <a
            href="#film"
            aria-label={journalVideo.label}
            className="hero-enter block overflow-hidden rounded-2xl border border-green/20 shadow-[0_32px_80px_-32px_rgba(186,255,114,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Image
              src={journalVideo.poster}
              alt="Pulpit Dziennika Tradera JWFOREX"
              width={1920}
              height={1080}
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full scale-[1.18] object-cover"
            />
          </a>
        </div>

        <HeroStats />
      </div>
    </section>
  );
};
