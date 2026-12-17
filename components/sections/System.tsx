import { HeroPerks } from "@/components/sections/HeroPerks";
import { system } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoCard } from "@/components/sections/BentoCard";
import { CourseVisual } from "@/components/sections/CourseVisual";
import { ResponseCard } from "@/components/sections/ResponseCard";
import { ShotVisual } from "@/components/sections/ShotVisual";
import { CommunityVisual } from "@/components/sections/CommunityVisual";

export const System = () => (
  <section id="kurs" className="scroll-mt-20 py-14 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow={system.eyebrow}
        title={system.title}
        accent={system.accent}
      />
      <div className="mt-6 sm:mt-8">
        <HeroPerks />
      </div>
      <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-6">
        <ResponseCard />
        <BentoCard {...system.course} className="lg:col-span-3">
          <CourseVisual />
        </BentoCard>
        <BentoCard {...system.analyses} className="lg:col-span-3">
          <ShotVisual image={system.analyses.image} />
        </BentoCard>
        <BentoCard {...system.caseStudies} className="lg:col-span-3">
          <ShotVisual image={system.caseStudies.image} />
        </BentoCard>
        <BentoCard {...system.community} className="lg:col-span-3">
          <CommunityVisual />
        </BentoCard>
        <BentoCard {...system.journal} className="lg:col-span-6">
          <ShotVisual image={system.journal.image} large />
        </BentoCard>
      </div>
    </div>
  </section>
);
