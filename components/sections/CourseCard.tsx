import { courseModules } from "@/content/site-content";
import { courseIcons } from "@/components/sections/constants";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  module: (typeof courseModules)[number];
  featured: boolean;
}

export const CourseCard = ({ module, featured }: CourseCardProps) => {
  const Icon = courseIcons[module.icon];
  const Tag = module.href ? "a" : "div";

  return (
    <Tag
      href={module.href}
      className={cn(
        "flex flex-col rounded-2xl border border-border bg-surface p-7",
        featured && "lg:row-span-2 lg:justify-between lg:p-10",
        module.href &&
          "transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-green/60"
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green/10 text-green-ink">
        <Icon size={24} />
      </span>
      <div className={cn("mt-5", featured && "lg:mt-16")}>
        <h3 className={cn("font-display text-lg font-semibold text-ink", featured && "lg:text-3xl")}>
          {module.title}
        </h3>
        <p className={cn("mt-2 max-w-md text-sm leading-relaxed text-muted", featured && "lg:text-base")}>
          {module.description}
        </p>
      </div>
    </Tag>
  );
};
