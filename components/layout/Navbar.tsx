"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Menu, X } from "lucide-react";
import { site } from "@/content/site-content";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn, scrollToId } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = usePathname() === "/";
  const anchorBase = isHome ? "" : "/";
  const goToPricing = () =>
    isHome ? scrollToId("cennik") : window.location.assign("/#cennik");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-2xl xl:grid xl:grid-cols-[1fr_auto_1fr] border px-4 transition-all duration-300 sm:px-6",
          scrolled
            ? "border-(--nav-border) bg-(--nav-bg) py-2 shadow-lg shadow-(color:--nav-shadow) backdrop-blur-md"
            : "border-transparent bg-(--nav-bg) py-3 backdrop-blur-md"
        )}
      >
        <a href={anchorBase + "#top"} className="flex items-center xl:justify-self-start">
          <Image
            src="/jw-logo-mark.png"
            alt={site.brand}
            width={190}
            height={260}
            priority
            className="h-10 w-auto [[data-theme=light]_&]:hidden"
          />
          <Image
            src="/landing/logo-light.png"
            alt={site.brand}
            width={190}
            height={260}
            unoptimized
            className="hidden h-10 w-auto [[data-theme=light]_&]:block"
          />
        </a>

        <nav className="hidden items-center gap-1.5 xl:flex">
          {site.nav.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-full border border-(--nav-accent)/40 px-3.5 py-2 text-sm font-medium text-(--nav-accent) transition-colors hover:border-(--nav-accent)"
              >
                <BookOpen size={15} />
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={anchorBase + item.href}
                className="rounded-full border border-(--nav-border) px-3.5 py-2 text-sm font-medium text-(--nav-text) transition-colors hover:border-(--nav-accent) hover:text-(--nav-accent)"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 xl:flex xl:justify-self-end">
          <ThemeToggle className="border-(--nav-border) text-(--nav-text) hover:text-(--nav-ink)" />
          <Button size="md" onClick={goToPricing}>
            Dołącz teraz
          </Button>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle className="border-(--nav-border) text-(--nav-text) hover:text-(--nav-ink)" />
          <button
            className="rounded-lg p-2 text-(--nav-ink)"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-(--nav-border) bg-(--nav-bg) backdrop-blur-md xl:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {site.nav.map((item) =>
                item.href.startsWith("/") ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-(--nav-accent) transition-colors hover:bg-(--nav-hover) hover:text-(--nav-ink)"
                  >
                    <BookOpen size={15} />
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={anchorBase + item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-(--nav-text) transition-colors hover:bg-(--nav-hover) hover:text-(--nav-ink)"
                  >
                    {item.label}
                  </a>
                )
              )}
              <Button
                className="mt-2 w-full"
                onClick={() => {
                  setMobileOpen(false);
                  goToPricing();
                }}
              >
                Dołącz teraz
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
