"use client";

import { motion } from "framer-motion";
import {
  PlayCircle,
  NotebookPen,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { courseModules } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionAurora } from "@/components/ui/SectionAurora";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  PlayCircle,
  NotebookPen,
  BookOpen,
};

export function Course() {
  return (
    <section id="kurs" className="relative overflow-hidden py-[2.1875rem] sm:py-24">
      <SectionAurora variant="left" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Kurs 4.0"
          title="Kompletny program nauki, a nie po prostu kolejna dawka nic nie wnoszącej wiedzy technicznej."
          accent="Kompletny program nauki,"
          description="Od podstaw struktury rynku po przetestowane systemy SMC — wszystko poukładane w jedną ścieżkę nauki."
        />

        <div className="mt-8 grid gap-5 sm:mt-14 sm:grid-cols-2">
          {courseModules.map((module, i) => {
            const Icon = icons[module.icon];
            return (
              <motion.a
                key={module.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                href={module.href}
                className={cn(
                  "relative overflow-hidden rounded-2xl border border-border bg-surface p-7",
                  i === 0 && "border-green/40! sm:col-span-2 sm:p-10 shadow-[0_24px_70px_-36px_rgba(186,255,114,0.5)]",
                  module.href &&
                    "cursor-pointer transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-green/60 hover:shadow-[0_0_32px_-8px] hover:shadow-green/40"
                )}
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-green/10 blur-2xl" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold-ink">
                  <Icon size={24} />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-semibold text-ink">
                  {module.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">
                  {module.description}
                </p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
