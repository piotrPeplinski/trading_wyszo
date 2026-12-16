"use client";

import { useCursorGlow } from "@/hooks/useCursorGlow";

export const CursorGlow = () => {
  const ref = useCursorGlow();

  return <div ref={ref} aria-hidden className="cursor-glow" />;
};
