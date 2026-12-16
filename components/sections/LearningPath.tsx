import { learningPath } from "@/content/site-content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PathStep } from "@/components/sections/PathStep";

export const LearningPath = () => (
  <section id="kurs" className="scroll-mt-20 py-14 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeading
        eyebrow={learningPath.eyebrow}
        title={learningPath.title}
        accent={learningPath.accent}
        description={learningPath.description}
      />

      <ol className="mt-10 grid sm:mt-14 lg:grid-cols-4">
        {learningPath.steps.map((step, i) => (
          <PathStep
            key={step.title}
            step={step}
            number={i + 1}
            last={i === learningPath.steps.length - 1}
          />
        ))}
      </ol>

      <div className="mt-6 rounded-2xl border border-green/30 bg-green/10 p-6 sm:p-8 lg:mt-12 lg:flex lg:items-center lg:gap-10">
        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl lg:w-2/5">
          {learningPath.outcomeTitle}
        </h3>
        <p className="mt-3 leading-relaxed text-muted lg:mt-0 lg:w-3/5">
          {learningPath.outcome}
        </p>
      </div>
    </div>
  </section>
);
