import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { NoSignals } from "@/components/sections/NoSignals";
import { System } from "@/components/sections/System";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { MobileCta } from "@/components/ui/MobileCta";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { Proof } from "@/components/sections/Proof";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main className="landing flex-1">
        <Hero />
        <StatsStrip />
        <System />
        <NoSignals />
        <Proof />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
