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

      <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-border bg-surface p-6 text-center sm:p-10 lg:mt-14">
        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
          {learningPath.outcomeTitle}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">
          {learningPath.outcome}
        </p>
      </div>
    </div>
  </section>
);
