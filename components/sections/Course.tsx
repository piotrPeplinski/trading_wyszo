import { courseModules } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/sections/CourseCard";

export const Course = () => (
  <section id="kurs" className="py-14 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading
        eyebrow="Kurs 4.0"
        title="Kompletny program nauki, a nie po prostu kolejna dawka nic nie wnoszącej wiedzy technicznej."
        description="Od podstaw struktury rynku po przetestowane systemy SMC — wszystko poukładane w jedną ścieżkę nauki."
        className="max-w-3xl"
      />

      <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2">
        {courseModules.map((module, i) => (
          <CourseCard key={module.title} module={module} featured={i === 0} />
        ))}
      </div>
    </div>
  </section>
);
