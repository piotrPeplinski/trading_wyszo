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
            ? "border-[#2f3431] bg-[#0a0a0a]/95 py-2 shadow-lg shadow-black/20 backdrop-blur-md"
            : "border-transparent bg-[#0a0a0a]/95 py-3 backdrop-blur-md"
        )}
      >
        <a href={anchorBase + "#top"} className="flex items-center xl:justify-self-start">
          <Image
            src="/jw-logo-mark.png"
            alt={site.brand}
            width={190}
            height={260}
            priority
            className="h-10 w-auto"
          />
        </a>

        <nav className="hidden items-center gap-1.5 xl:flex">
          {site.nav.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-full border border-green/30 px-3.5 py-2 text-sm font-medium text-green transition-colors hover:border-green"
              >
                <BookOpen size={15} />
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={anchorBase + item.href}
                className="rounded-full border border-[#2f3431] px-3.5 py-2 text-sm font-medium text-[#a7ada6] transition-colors hover:border-green hover:text-green"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 xl:flex xl:justify-self-end">
          <ThemeToggle className="border-[#2f3431] text-[#a7ada6] hover:text-[#f1f3ef]" />
          <Button size="md" onClick={goToPricing}>
            Dołącz teraz
          </Button>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle className="border-[#2f3431] text-[#a7ada6] hover:text-[#f1f3ef]" />
          <button
            className="rounded-lg p-2 text-[#f1f3ef]"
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
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-[#2f3431] bg-[#0a0a0a]/95 backdrop-blur-md xl:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {site.nav.map((item) =>
                item.href.startsWith("/") ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-green transition-colors hover:bg-[#191c1a] hover:text-[#f1f3ef]"
                  >
                    <BookOpen size={15} />
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={anchorBase + item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#a7ada6] transition-colors hover:bg-[#191c1a] hover:text-[#f1f3ef]"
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
