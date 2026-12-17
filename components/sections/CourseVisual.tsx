import { system } from "@/content/site-content";

export const CourseVisual = () => (
  <ol className="flex flex-col gap-2">
    {system.course.steps.map((step, i) => (
      <li
        key={step.title}
        className="flex items-center gap-3 rounded-xl border border-green/25 bg-green/5 px-3 py-2"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-green text-xs font-bold text-[#06110b]">
          {i + 1}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold leading-snug text-ink">{step.title}</span>
          <span className="block text-xs leading-snug text-muted">{step.detail}</span>
        </span>
      </li>
    ))}
  </ol>
);
