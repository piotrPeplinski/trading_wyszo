"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { hero } from "@/content/site-content";
import { HeroPerks } from "@/components/sections/HeroPerks";
import { Button } from "@/components/ui/Button";
import { HeroInstagram } from "@/components/sections/HeroInstagram";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { scrollToId } from "@/lib/utils";

const particles = [
  { top: "18%", left: "12%", size: 4, delay: "0s" },
  { top: "30%", left: "82%", size: 6, delay: "1.2s" },
  { top: "62%", left: "8%", size: 5, delay: "2.1s" },
  { top: "72%", left: "76%", size: 4, delay: "0.6s" },
  { top: "45%", left: "50%", size: 3, delay: "1.8s" },
  { top: "20%", left: "60%", size: 5, delay: "0.9s" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="aurora-blob left-[-10%] top-[-10%] h-[420px] w-[420px] bg-green/25"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="aurora-blob right-[-8%] top-[10%] h-[380px] w-[380px] bg-gold/20"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="aurora-blob bottom-[-15%] left-[30%] h-[460px] w-[460px] bg-green/15"
          style={{ animationDelay: "6s" }}
        />
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,var(--color-bg)_75%)]" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-6">

        <motion.div
          className="hidden sm:block"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <HeroPerks />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl font-display sm:mt-6 text-4xl leading-[1.05] text-ink sm:text-5xl md:text-[4rem]"
        >
          {hero.headline.map((line, i) => (
            <span key={i} className="block">
              {line === hero.shimmerWord ? (
                <span className="text-shimmer">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {hero.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button size="lg" onClick={() => scrollToId("cennik")}>
            {hero.ctaPrimary} <ArrowRight size={18} />
          </Button>
          <a
            href="#film"
            className="inline-flex h-13 items-center gap-2 rounded-full px-7 text-base font-medium text-muted transition-colors hover:text-ink"
          >
            {hero.ctaSecondary} <ChevronDown size={16} />
          </a>
        </motion.div>

        <HeroInstagram />

        <div className="mt-8 sm:hidden">
          <HeroPerks />
        </div>

        <HeroVideo />
      </div>
    </section>
  );
}
