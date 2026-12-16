import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Features } from "@/components/sections/Features";
import { Course } from "@/components/sections/Course";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { FinalCta } from "@/components/sections/FinalCta";
import { MemberArea } from "@/components/sections/MemberArea";
import { Proof } from "@/components/sections/Proof";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="landing flex-1">
        <Hero />
        <StatsStrip />
        <Proof />
        <Features />
        <Course />
        <TrustBar />
        <MemberArea />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
