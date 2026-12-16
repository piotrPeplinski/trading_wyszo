import { system } from "@/content/site-content";

export const CourseVisual = () => (
  <ol className="flex flex-col gap-2">
    {system.course.steps.map((step, i) => (
      <li
        key={step}
        className="flex items-center gap-3 rounded-xl border border-green/25 bg-green/5 px-3 py-2 text-sm text-ink"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-green text-xs font-bold text-[#06110b]">
          {i + 1}
        </span>
        {step}
      </li>
    ))}
  </ol>
);
