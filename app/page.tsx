import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { LearningPath } from "@/components/sections/LearningPath";
import { CursorGlow } from "@/components/ui/CursorGlow";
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
        <LearningPath />
        <Proof />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
