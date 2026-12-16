import { system } from "@/content/site-content";

export const CourseVisual = () => (
  <ol className="grid gap-1.5 sm:grid-cols-2 sm:grid-flow-col sm:grid-rows-7">
    {system.course.steps.map((step, i) => (
      <li
        key={step}
        className="flex items-center gap-2 rounded-lg border border-green/25 bg-green/5 px-2 py-1.5 text-xs leading-snug text-ink"
      >
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-green text-[10px] font-bold text-[#06110b]">
          {i + 1}
        </span>
        {step}
      </li>
    ))}
  </ol>
);
