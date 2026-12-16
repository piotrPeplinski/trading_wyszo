"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="eyebrow mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-green-ink">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl leading-[1.1] text-ink sm:text-[2.75rem]">
        {accent && title.includes(accent) ? (
          <>
            {title.slice(0, title.indexOf(accent))}
            <span className="accent">{accent}</span>
            {title.slice(title.indexOf(accent) + accent.length)}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
