import { system } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BentoCard } from "@/components/sections/BentoCard";
import { CourseVisual } from "@/components/sections/CourseVisual";
import { ResponseVisual } from "@/components/sections/ResponseVisual";
import { AnalysesVisual } from "@/components/sections/AnalysesVisual";
import { CaseStudiesVisual } from "@/components/sections/CaseStudiesVisual";
import { CommunityVisual } from "@/components/sections/CommunityVisual";

export const System = () => (
  <section id="kurs" className="scroll-mt-20 py-14 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading
        eyebrow={system.eyebrow}
        title={system.title}
        accent={system.accent}
        description={system.description}
      />
      <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-6">
        <BentoCard {...system.response} className="border-green/50 shadow-[0_0_60px_-24px] shadow-green/60 lg:col-span-6">
          <ResponseVisual />
        </BentoCard>
        <BentoCard {...system.course} className="lg:col-span-3">
          <CourseVisual />
        </BentoCard>
        <BentoCard {...system.analyses} className="lg:col-span-3">
          <AnalysesVisual />
        </BentoCard>
        <BentoCard {...system.caseStudies} className="lg:col-span-3">
          <CaseStudiesVisual />
        </BentoCard>
        <BentoCard {...system.community} className="lg:col-span-3">
          <CommunityVisual />
        </BentoCard>
      </div>
    </div>
  </section>
);
